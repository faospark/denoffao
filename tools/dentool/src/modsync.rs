use clap::Args;
use html_escape::decode_html_entities;
use regex::Regex;
use std::fs;
use std::path::{Path, PathBuf};

#[derive(Args)]
pub struct ModsyncArgs {
    /// Path to saved Nexus Mods 'My Content' HTML file
    #[arg(long = "nexus-html")]
    pub nexus_html: Option<PathBuf>,

    /// Copy mod thumbnails from saved Nexus _files folder into assets/mods/
    #[arg(long = "copy-thumbs")]
    pub copy_thumbs: bool,

    /// Print a clean, ready-to-paste Discord post for selected mod IDs
    #[arg(long = "discord")]
    pub discord: bool,

    /// Mod IDs to include in Discord post (default: top 3 in ALL_MODS_DATA)
    #[arg(long = "ids", num_args = 0..)]
    pub ids: Vec<String>,

    /// Optional category filter (e.g. suikoden, ffvi, ffix, ffpr, chrono)
    #[arg(short = 'c', long = "category")]
    pub category: Option<String>,

    /// Announcement page URL for Discord post
    #[arg(long = "page-url", default_value = "https://denoffao.me/recent-updates.html")]
    pub page_url: String,
}

struct NexusEntry {
    id: String,
    title: String,
    img_src: String,
    img_name: String,
    endorsements: String,
    downloads: String,
}

struct ComponentMod {
    id: String,
    title: String,
    url: String,
    category: String,
    desc: String,
}

fn parse_nexus_html(html_path: &Path) -> Vec<NexusEntry> {
    let raw = fs::read(html_path)
        .map(|b| String::from_utf8_lossy(&b).into_owned())
        .unwrap_or_default();

    // Split on <li class="mod-tile" id="editable-mod-...
    let tile_start_re =
        Regex::new(r#"(?i)<li class="mod-tile" id="editable-mod-(\d+)-(\d+)">"#).unwrap();
    let img_re = Regex::new(r#"<img\s+src="([^"]+)""#).unwrap();
    let title_re = Regex::new(r#"(?s)<h3><a\s+href="([^"]+)">(.*?)</a></h3>"#).unwrap();
    let end_re =
        Regex::new(r#"(?s)class="endorsecount[^"]*".*?<span class="flex-label">([^<]+)</span>"#)
            .unwrap();
    let dl_re =
        Regex::new(r#"(?s)class="duel_downloadcount[^"]*".*?<span class="flex-label">([^<]+)</span>"#)
            .unwrap();

    let matches: Vec<_> = tile_start_re.captures_iter(&raw).collect();
    let mut entries = Vec::with_capacity(matches.len());

    for (i, caps) in matches.iter().enumerate() {
        let full = caps.get(0).unwrap();
        let mod_id = caps[2].to_string();
        let start = full.end();
        let end = if i + 1 < matches.len() {
            matches[i + 1].get(0).unwrap().start()
        } else {
            raw[start..]
                .find("</ul>")
                .map(|off| start + off)
                .unwrap_or(raw.len())
        };
        let body = &raw[start..end];

        let img_src = img_re
            .captures(body)
            .map(|c| decode_html_entities(&c[1]).into_owned())
            .unwrap_or_default();
        let img_name = Path::new(&img_src)
            .file_name()
            .and_then(|n| n.to_str())
            .unwrap_or("")
            .to_string();
        let title = title_re
            .captures(body)
            .map(|c| decode_html_entities(c[2].trim()).into_owned())
            .unwrap_or_else(|| format!("Mod #{mod_id}"));
        let endorsements = end_re
            .captures(body)
            .map(|c| c[1].trim().to_string())
            .unwrap_or_else(|| "0".to_string());
        let downloads = dl_re
            .captures(body)
            .map(|c| c[1].trim().to_string())
            .unwrap_or_else(|| "0/0".to_string());

        entries.push(NexusEntry {
            id: mod_id,
            title,
            img_src,
            img_name,
            endorsements,
            downloads,
        });
    }

    entries
}

fn copy_thumbnails(root: &Path, html_path: &Path, entries: &[NexusEntry]) -> usize {
    let dest_dir = root.join("assets").join("mods");
    let _ = fs::create_dir_all(&dest_dir);
    let base_dir = html_path.parent().unwrap_or_else(|| Path::new("."));
    let mut copied = 0;

    for e in entries {
        if e.img_src.is_empty() {
            continue;
        }
        let src_file = base_dir.join(&e.img_src);
        if src_file.is_file() {
            if let Some(name) = src_file.file_name() {
                let dst_file = dest_dir.join(name);
                let src_len = fs::metadata(&src_file).map(|m| m.len()).unwrap_or(0);
                let dst_len = fs::metadata(&dst_file).map(|m| m.len()).ok();
                if dst_len != Some(src_len) {
                    if fs::copy(&src_file, &dst_file).is_ok() {
                        copied += 1;
                        println!(
                            "[dentool modsync] Copied thumbnail: assets/mods/{}",
                            name.to_string_lossy()
                        );
                    }
                }
            }
        }
    }
    copied
}

fn load_components_mods(root: &Path) -> Vec<ComponentMod> {
    let comp_path = root.join("components.js");
    let Ok(text) = fs::read_to_string(&comp_path) else {
        return Vec::new();
    };
    let arr_re = Regex::new(r"(?s)const\s+ALL_MODS_DATA\s*=\s*\[(.*?)\n\];").unwrap();
    let Some(caps) = arr_re.captures(&text) else {
        return Vec::new();
    };
    let block = &caps[1];
    let obj_re = Regex::new(
        r#"(?s)\{\s*"id"\s*:\s*([0-9"]+[A-Za-z0-9_-]*"?)\s*,\s*"title"\s*:\s*"([^"]+)"\s*,\s*"url"\s*:\s*"([^"]+)".*?"category"\s*:\s*"([^"]+)".*?"desc"\s*:\s*"([^"]*)""#,
    )
    .unwrap();

    obj_re
        .captures_iter(block)
        .map(|om| ComponentMod {
            id: om[1].trim_matches('"').to_string(),
            title: om[2].to_string(),
            url: om[3].to_string(),
            category: om[4].to_string(),
            desc: om[5].to_string(),
        })
        .collect()
}

fn generate_discord_post(
    root: &Path,
    ids: &[String],
    category: Option<&str>,
    page_url: &str,
) -> String {
    let mut mods = load_components_mods(root);
    if let Some(cat) = category {
        mods.retain(|m| m.category.eq_ignore_ascii_case(cat));
    }

    let selected: Vec<&ComponentMod> = if !ids.is_empty() {
        ids.iter()
            .filter_map(|target| mods.iter().find(|m| m.id == *target))
            .collect()
    } else {
        mods.iter().take(3).collect()
    };

    let mut lines = vec![
        "# 🛡️ Recent Mod Updates".to_string(),
        String::new(),
        format!("Full announcement page: {page_url}"),
        String::new(),
    ];

    for m in selected {
        lines.push(format!("* **{}** — {}", m.title, m.desc));
        lines.push(format!("  {}", m.url));
    }

    lines.join("\n")
}

pub fn run(root: &PathBuf, args: ModsyncArgs) -> Result<(), u8> {
    if let Some(ref hp) = args.nexus_html {
        if !hp.exists() {
            eprintln!("[dentool modsync] Error: File not found: {}", hp.display());
            return Err(1);
        }
        let entries = parse_nexus_html(hp);
        let fname = hp.file_name().and_then(|n| n.to_str()).unwrap_or("");
        println!(
            "[dentool modsync] Parsed {} mods from {fname} (ordered as on page):",
            entries.len()
        );
        for (idx, e) in entries.iter().enumerate() {
            println!(
                "  {:2}. [#{}] {} | ★ {} | DL {} | {}",
                idx + 1,
                e.id,
                e.title,
                e.endorsements,
                e.downloads,
                e.img_name
            );
        }
        if args.copy_thumbs {
            let copied = copy_thumbnails(root, hp, &entries);
            println!(
                "[dentool modsync] Copied {copied} new/updated thumbnail(s) to assets/mods/"
            );
        }
    }

    if args.discord {
        println!(
            "\n{}",
            generate_discord_post(root, &args.ids, args.category.as_deref(), &args.page_url)
        );
    }

    if args.nexus_html.is_none() && !args.discord {
        println!("[dentool modsync] Specify --nexus-html <path> and/or --discord. Run `dentool modsync --help` for options.");
    }

    Ok(())
}
