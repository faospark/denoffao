use crate::{get_active_html_files, REDIRECT_ONLY_HTML};
use clap::Args;
use regex::Regex;
use std::collections::{BTreeMap, BTreeSet};
use std::fs;
use std::path::PathBuf;

#[derive(Args)]
pub struct AuditArgs {
    /// Auto-fix stray doctype prefixes, invalid finalfantasyix slugs, and missing Schema.org microdata
    #[arg(long = "fix")]
    pub fix: bool,
}

fn get_page_schema_type(filename: &str) -> &'static str {
    if filename == "index.html" {
        return "https://schema.org/WebSite";
    }
    if matches!(
        filename,
        "projects.html"
            | "mods.html"
            | "blog.html"
            | "project-chrono-cross.html"
            | "project-ffvi-old-ver-mods.html"
    ) {
        return "https://schema.org/CollectionPage";
    }
    if filename == "recent-updates.html" {
        return "https://schema.org/Article";
    }
    if filename.starts_with("project-") {
        return "https://schema.org/SoftwareApplication";
    }
    "https://schema.org/WebPage"
}

fn inject_html_microdata(filename: &str, raw: &str) -> String {
    let schema_type = get_page_schema_type(filename);
    let mut out = raw.to_string();

    // 1. Root <main class="...">
    let main_re = Regex::new(r#"(<main\s+class="[^"]*")([^>]*>)"#).unwrap();
    out = main_re
        .replace(&out, |caps: &regex::Captures| {
            if caps[2].contains("itemscope") {
                caps[0].to_string()
            } else {
                format!(r#"{} itemscope itemtype="{}"{}"#, &caps[1], schema_type, &caps[2])
            }
        })
        .into_owned();

    // 2. Primary <h1 class="hero-title"...>
    let prop_name = if schema_type.ends_with("Article") {
        "headline"
    } else {
        "name"
    };
    let h1_re = Regex::new(r#"(<h1\s+class="hero-title")([^>]*>)"#).unwrap();
    out = h1_re
        .replace(&out, |caps: &regex::Captures| {
            if caps[2].contains("itemprop=") {
                caps[0].to_string()
            } else {
                format!(r#"{} itemprop="{}"{}"#, &caps[1], prop_name, &caps[2])
            }
        })
        .into_owned();

    // 3. Hero banner image
    let hero_img_re = Regex::new(r#"(<img\b[^>]*\bclass="hero-banner-img")([^>]*>)"#).unwrap();
    out = hero_img_re
        .replace(&out, |caps: &regex::Captures| {
            if caps[0].contains("itemprop=") {
                caps[0].to_string()
            } else {
                format!(r#"{} itemprop="image"{}"#, &caps[1], &caps[2])
            }
        })
        .into_owned();

    // 4. Project showcase cards
    let card_re =
        Regex::new(r#"(<(?:article|section)\s+class="(?:project-card|project-subcard|project-entry)"[^>]*)(>)"#)
            .unwrap();
    out = card_re
        .replace_all(&out, |caps: &regex::Captures| {
            if caps[1].contains("itemscope") {
                caps[0].to_string()
            } else {
                format!(
                    r#"{} itemscope itemtype="https://schema.org/SoftwareApplication">"#,
                    &caps[1]
                )
            }
        })
        .into_owned();

    let title_re =
        Regex::new(r#"(<h[23]\s+class="(?:project-title|project-subcard-title)"[^>]*)(>)"#).unwrap();
    out = title_re
        .replace_all(&out, |caps: &regex::Captures| {
            if caps[1].contains("itemprop=") {
                caps[0].to_string()
            } else {
                format!(r#"{} itemprop="name">"#, &caps[1])
            }
        })
        .into_owned();

    let desc_re =
        Regex::new(r#"(<p\s+class="(?:project-description|project-subcard-desc)"[^>]*)(>)"#).unwrap();
    out = desc_re
        .replace_all(&out, |caps: &regex::Captures| {
            if caps[1].contains("itemprop=") {
                caps[0].to_string()
            } else {
                format!(r#"{} itemprop="description">"#, &caps[1])
            }
        })
        .into_owned();

    // 5. Breadcrumb navigation
    let bc_re = Regex::new(r#"(<nav\s+aria-label="Breadcrumb"\s+class="[^"]*")([^>]*>)"#).unwrap();
    out = bc_re
        .replace_all(&out, |caps: &regex::Captures| {
            if caps[2].contains("itemscope") {
                caps[0].to_string()
            } else {
                format!(
                    r#"{} itemscope itemtype="https://schema.org/BreadcrumbList"{}"#,
                    &caps[1], &caps[2]
                )
            }
        })
        .into_owned();

    out
}

pub fn run(root: &PathBuf, args: AuditArgs) -> Result<(), u8> {
    let auto_fix = args.fix;
    let mut issues: Vec<String> = Vec::new();
    let mut fixed: Vec<String> = Vec::new();

    let html_files = get_active_html_files(root);
    let mut versions_seen: BTreeMap<&str, BTreeMap<String, String>> = BTreeMap::new();

    let doctype_re = Regex::new(r"(?i)<!DOCTYPE\s+html>").unwrap();
    let html_tag_re = Regex::new(r"(?i)<html\b").unwrap();
    let logus_re = Regex::new(r"(?i)logus(?:\s*\(Custom\))?\.png").unwrap();
    let ffix_re = Regex::new(r"(?i)nexusmods\.com/finalfantasyix/").unwrap();
    let forup_re = Regex::new(r"(?i)(?:og:image|twitter:image)[^>]*forup_291x\.png").unwrap();
    let img_re = Regex::new(r#"(?i)<img\b[^>]*\bsrc="([^"]+)""#).unwrap();
    let css_ver_re = Regex::new(r"obsidian\.min\.css\?v=([0-9A-Za-z._-]+)").unwrap();
    let js_ver_re = Regex::new(r"components\.min\.js\?v=([0-9A-Za-z._-]+)").unwrap();
    let card_top_re = Regex::new(
        r#"(?s)<div class="card-top-bar">.*?<div class="card-top-tags">(.*?)</div>\s*</div>"#,
    )
    .unwrap();

    for p in &html_files {
        let fname = p.file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        let Ok(orig) = fs::read_to_string(p) else {
            issues.push(format!("{fname}: Unable to read file"));
            continue;
        };
        let mut raw = orig.clone();

        // 1. Doctype & stray prefix check
        if let Some(m_doc) = doctype_re.find(&raw) {
            if m_doc.start() > 0 {
                let prefix = raw[..m_doc.start()].trim().to_string();
                if !prefix.is_empty() {
                    if auto_fix {
                        raw = raw[m_doc.start()..].to_string();
                        fixed.push(format!(
                            "{fname}: Removed stray prefix '{prefix}' before <!DOCTYPE html>"
                        ));
                    } else {
                        issues.push(format!(
                            "{fname}: Stray text '{prefix}' before <!DOCTYPE html>"
                        ));
                    }
                }
            }
            if let (Some(m_doc2), Some(m_html)) = (doctype_re.find(&raw), html_tag_re.find(&raw)) {
                if m_html.start() > m_doc2.end() {
                    let between = raw[m_doc2.end()..m_html.start()].trim().to_string();
                    if !between.is_empty() {
                        if auto_fix {
                            raw = format!("{}\n{}", &raw[..m_doc2.end()], &raw[m_html.start()..]);
                            fixed.push(format!(
                                "{fname}: Removed stray text '{between}' before <html>"
                            ));
                        } else {
                            issues.push(format!("{fname}: Stray text '{between}' before <html>"));
                        }
                    }
                }
            }
        } else {
            issues.push(format!("{fname}: Missing <!DOCTYPE html> declaration"));
        }

        // 2. Forbidden assets & wrong Nexus slugs
        if logus_re.is_match(&raw) {
            issues.push(format!("{fname}: Forbidden asset 'logus.png' referenced"));
        }
        if ffix_re.is_match(&raw) {
            if auto_fix {
                raw = ffix_re
                    .replace_all(&raw, "nexusmods.com/finalfantasy9/")
                    .into_owned();
                fixed.push(format!(
                    "{fname}: Replaced nexusmods.com/finalfantasyix/ -> finalfantasy9/"
                ));
            } else {
                issues.push(format!(
                    "{fname}: Invalid Nexus slug 'finalfantasyix' (must be 'finalfantasy9')"
                ));
            }
        }

        // 3. Legacy forup_291x.png in og:image / twitter:image
        if forup_re.is_match(&raw) {
            issues.push(format!(
                "{fname}: Legacy 'forup_291x.png' used in og:image / twitter:image"
            ));
        }

        // 4. Local <img src="..."> existence
        for caps in img_re.captures_iter(&raw) {
            let src = caps[1].trim();
            if src.is_empty()
                || src.starts_with("http://")
                || src.starts_with("https://")
                || src.starts_with("data:")
                || src.starts_with("${")
            {
                continue;
            }
            let clean = src
                .split('?')
                .next()
                .unwrap_or(src)
                .split('#')
                .next()
                .unwrap_or(src)
                .trim_start_matches("./")
                .trim_start_matches('/');
            if !root.join(clean).exists() {
                issues.push(format!("{fname}: Missing local image '{clean}'"));
            }
        }

        // 5. Track ?v= query strings on active pages
        if !REDIRECT_ONLY_HTML.contains(&fname.as_str()) {
            for (asset_name, re) in [("obsidian.min.css", &css_ver_re), ("components.min.js", &js_ver_re)] {
                if let Some(caps) = re.captures(&raw) {
                    versions_seen
                        .entry(asset_name)
                        .or_default()
                        .insert(fname.clone(), caps[1].to_string());
                } else {
                    issues.push(format!(
                        "{fname}: Missing ?v= cache-busting parameter on {asset_name}"
                    ));
                }
            }
        }

        // 6. .card-top-bar .card-top-tags clutter
        if fname != "guestbook.html" {
            for caps in card_top_re.captures_iter(&raw) {
                if caps[1].contains("<span") {
                    issues.push(format!(
                        r#"{fname}: Contains <span class="tag"> clutter inside .card-top-bar .card-top-tags"#
                    ));
                    break;
                }
            }
        }

        // 7. JSON-LD & HTML5 Schema.org Microdata
        if !REDIRECT_ONLY_HTML.contains(&fname.as_str()) {
            if !raw.contains("application/ld+json") {
                issues.push(format!(
                    r#"{fname}: Missing <script type="application/ld+json"> structured data"#
                ));
            }
            if auto_fix {
                let new_micro = inject_html_microdata(&fname, &raw);
                if new_micro != raw {
                    raw = new_micro;
                    fixed.push(format!(
                        "{fname}: Injected Schema.org Microdata (itemscope/itemtype/itemprop)"
                    ));
                }
            }
            if !raw.contains("itemscope") || !raw.contains("itemtype=") {
                issues.push(format!(
                    "{fname}: Missing HTML5 Schema.org Microdata (itemscope / itemtype)"
                ));
            }
        }

        if raw != orig {
            if let Err(e) = fs::write(p, raw.as_bytes()) {
                issues.push(format!("{fname}: Failed to write file: {e}"));
            }
        }
    }

    // Check ?v= consistency across all pages
    for (asset_name, page_map) in &versions_seen {
        let unique: BTreeSet<&String> = page_map.values().collect();
        if unique.len() > 1 {
            let list: Vec<&str> = unique.into_iter().map(|s| s.as_str()).collect();
            issues.push(format!("Inconsistent ?v= on {asset_name}: {:?}", list));
        }
    }

    // Check components.js and assets/blog/blog_data.js
    for js_rel in ["components.js", "assets/blog/blog_data.js"] {
        let jp = root.join(js_rel);
        let Ok(jorig) = fs::read_to_string(&jp) else {
            continue;
        };
        let mut jraw = jorig.clone();

        if logus_re.is_match(&jraw) {
            issues.push(format!("{js_rel}: Forbidden asset 'logus.png' referenced"));
        }
        if ffix_re.is_match(&jraw) {
            if auto_fix {
                jraw = ffix_re
                    .replace_all(&jraw, "nexusmods.com/finalfantasy9/")
                    .into_owned();
                fixed.push(format!(
                    "{js_rel}: Replaced nexusmods.com/finalfantasyix/ -> finalfantasy9/"
                ));
            } else {
                issues.push(format!(
                    "{js_rel}: Invalid Nexus slug 'finalfantasyix' (must be 'finalfantasy9')"
                ));
            }
        }

        if jraw != jorig {
            if let Err(e) = fs::write(&jp, jraw.as_bytes()) {
                issues.push(format!("{js_rel}: Failed to write file: {e}"));
            }
        }
    }

    for fmsg in &fixed {
        println!("[FIXED] {fmsg}");
    }

    if !issues.is_empty() {
        println!("[dentool audit] Found {} issue(s):", issues.len());
        for imsg in &issues {
            println!("  - {imsg}");
        }
        return Err(1);
    }

    println!(
        "[dentool audit] OK — Audited {} active HTML pages, components.js, and blog_data.js (0 issues).",
        html_files.len()
    );
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn microdata_injection_adds_missing_attributes_and_is_idempotent() {
        let html = r#"<main class="page"><h1 class="hero-title">Kyaro</h1><article class="project-card"><h2 class="project-title">Mod</h2></article></main>"#;
        let once = inject_html_microdata("project-kyaro.html", html);
        assert!(once.contains(r#"itemscope itemtype="https://schema.org/SoftwareApplication""#));
        assert!(once.contains(r#"<h1 class="hero-title" itemprop="name">"#));
        assert!(once.contains(r#"<h2 class="project-title" itemprop="name">"#));
        assert_eq!(inject_html_microdata("project-kyaro.html", &once), once);
    }
}
