use crate::{get_active_html_files, REDIRECT_ONLY_HTML};
use chrono::Local;
use clap::Args;
use regex::Regex;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;

#[derive(Args)]
pub struct BuildArgs {
    /// Explicit cache-busting query string (default: YYYYMMDD or YYYYMMDD-N)
    #[arg(short = 'v', long = "version")]
    pub version: Option<String>,

    /// Also increment CACHE_NAME in sw.js (e.g. denoffao-pwa-v7 -> v8)
    #[arg(long = "bump-sw")]
    pub bump_sw: bool,

    /// Skip running `npm run build`
    #[arg(long = "no-npm")]
    pub no_npm: bool,
}

fn compute_next_version(root: &Path, explicit: Option<&str>) -> String {
    if let Some(v) = explicit {
        return v.to_string();
    }
    let today = Local::now().format("%Y%m%d").to_string();
    let index_path = root.join("index.html");
    if let Ok(text) = fs::read_to_string(&index_path) {
        let re = Regex::new(r"obsidian\.min\.css\?v=([0-9A-Za-z._-]+)").unwrap();
        if let Some(caps) = re.captures(&text) {
            let cur = &caps[1];
            if cur == today {
                return format!("{today}-2");
            }
            let prefix = format!("{today}-");
            if let Some(rest) = cur.strip_prefix(&prefix) {
                if let Ok(rev) = rest.parse::<u32>() {
                    return format!("{today}-{}", rev + 1);
                }
            }
        }
    }
    today
}

fn update_html_cache_versions(html_files: &[PathBuf], version_str: &str) -> Result<usize, String> {
    let mut updated = 0;
    let css_pat = Regex::new(r"(obsidian\.min\.css\?v=)[0-9A-Za-z._-]+").unwrap();
    let js_pat = Regex::new(r"(components\.min\.js\?v=)[0-9A-Za-z._-]+").unwrap();
    let blog_pat = Regex::new(r"(assets/blog/blog_data\.js)(?:\?v=[0-9A-Za-z._-]+)?").unwrap();

    for p in html_files {
        let fname = p.file_name().and_then(|n| n.to_str()).unwrap_or("");
        if REDIRECT_ONLY_HTML.contains(&fname) {
            continue;
        }
        let Ok(orig) = fs::read_to_string(p) else {
            continue;
        };
        let step1 = css_pat.replace_all(&orig, format!("${{1}}{version_str}"));
        let step2 = js_pat.replace_all(&step1, format!("${{1}}{version_str}"));
        let new_text = blog_pat.replace_all(&step2, format!("${{1}}?v={version_str}"));
        if new_text != orig {
            fs::write(p, new_text.as_bytes())
                .map_err(|e| format!("Failed to write {}: {e}", p.display()))?;
            updated += 1;
        }
    }
    Ok(updated)
}

fn sync_service_worker(
    root: &Path,
    html_files: &[PathBuf],
    bump_sw: bool,
) -> Result<Option<String>, String> {
    let sw_path = root.join("sw.js");
    let Ok(orig) = fs::read_to_string(&sw_path) else {
        return Ok(None);
    };
    let mut new_text = orig.clone();

    for p in html_files {
        let fname = p.file_name().and_then(|n| n.to_str()).unwrap_or("");
        if REDIRECT_ONLY_HTML.contains(&fname) {
            continue;
        }
        let rel = format!("'./{fname}'");
        if !new_text.contains(&rel) {
            new_text = new_text.replacen(
                "  './index.html',\n",
                &format!("  './index.html',\n  {rel},\n"),
                1,
            );
        }
    }

    let cache_re = Regex::new(r"const\s+CACHE_NAME\s*=\s*'denoffao-pwa-v(\d+)';").unwrap();
    let mut current_cache = None;
    if let Some(caps) = cache_re.captures(&new_text) {
        if let Ok(mut ver_num) = caps[1].parse::<u32>() {
            if bump_sw || new_text != orig {
                ver_num += 1;
                let replacement = format!("const CACHE_NAME = 'denoffao-pwa-v{ver_num}';");
                new_text = cache_re.replace(&new_text, replacement.as_str()).into_owned();
            }
            current_cache = Some(format!("denoffao-pwa-v{ver_num}"));
        }
    }

    if new_text != orig {
        fs::write(&sw_path, new_text.as_bytes())
            .map_err(|e| format!("Failed to write {}: {e}", sw_path.display()))?;
    }
    Ok(current_cache)
}

fn sync_sitemap(root: &Path, html_files: &[PathBuf]) -> Result<usize, String> {
    let sitemap_path = root.join("sitemap.xml");
    let Ok(orig) = fs::read_to_string(&sitemap_path) else {
        return Ok(0);
    };
    let mut new_text = orig.clone();
    let today_iso = Local::now().format("%Y-%m-%d").to_string();
    let mut added = 0;

    for p in html_files {
        let fname = p.file_name().and_then(|n| n.to_str()).unwrap_or("");
        if REDIRECT_ONLY_HTML.contains(&fname) || fname == "index.html" {
            continue;
        }
        let loc = format!("https://denoffao.me/{fname}");
        if !new_text.contains(&loc) {
            let entry = format!(
                "  <url>\n    <loc>{loc}</loc>\n    <lastmod>{today_iso}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n"
            );
            new_text = new_text.replacen("</urlset>", &format!("{entry}</urlset>"), 1);
            added += 1;
        }
    }

    if new_text != orig {
        fs::write(&sitemap_path, new_text.as_bytes())
            .map_err(|e| format!("Failed to write {}: {e}", sitemap_path.display()))?;
    }
    Ok(added)
}

pub fn run(root: &PathBuf, args: BuildArgs) -> Result<(), u8> {
    let html_files = get_active_html_files(root);
    let version_str = compute_next_version(root, args.version.as_deref());

    let updated_html = update_html_cache_versions(&html_files, &version_str).map_err(|e| {
        eprintln!("[dentool build] Error: {e}");
        1u8
    })?;
    let sw_cache = sync_service_worker(root, &html_files, args.bump_sw).map_err(|e| {
        eprintln!("[dentool build] Error: {e}");
        1u8
    })?;
    let added_sitemap = sync_sitemap(root, &html_files).map_err(|e| {
        eprintln!("[dentool build] Error: {e}");
        1u8
    })?;

    println!(
        "[dentool build] Cache query string: ?v={version_str} ({updated_html} HTML files updated)"
    );
    if let Some(cache) = sw_cache {
        println!("[dentool build] Service Worker cache: {cache}");
    }
    if added_sitemap > 0 {
        println!("[dentool build] Added {added_sitemap} new page(s) to sitemap.xml");
    }

    if !args.no_npm {
        let npm_cmd = if cfg!(windows) { "npm.cmd" } else { "npm" };
        let status = Command::new(npm_cmd)
            .args(["run", "build"])
            .current_dir(root)
            .status();
        match status {
            Ok(s) if s.success() => {}
            Ok(s) => return Err(s.code().unwrap_or(1) as u8),
            Err(e) => {
                eprintln!("[dentool build] Error running npm run build: {e}");
                return Err(1);
            }
        }
    }

    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn compute_next_version_increments_same_day_suffix() {
        let dir = std::env::temp_dir().join("dentool_test_build_ver");
        let _ = fs::create_dir_all(&dir);
        let today = Local::now().format("%Y%m%d").to_string();
        let idx = dir.join("index.html");

        fs::write(&idx, format!(r#"<link href="assets/obsidian.min.css?v={today}">"#)).unwrap();
        assert_eq!(compute_next_version(&dir, None), format!("{today}-2"));

        fs::write(&idx, format!(r#"<link href="assets/obsidian.min.css?v={today}-4">"#)).unwrap();
        assert_eq!(compute_next_version(&dir, None), format!("{today}-5"));
        assert_eq!(compute_next_version(&dir, Some("custom-1")), "custom-1");

        let _ = fs::remove_dir_all(&dir);
    }
}
