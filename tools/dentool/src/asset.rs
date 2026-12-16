use crate::FROZEN_HTML;
use clap::Args;
use image::codecs::jpeg::JpegEncoder;
use image::imageops::FilterType;
use image::GenericImageView;
use regex::Regex;
use std::fs;
use std::path::{Path, PathBuf};

#[derive(Args)]
pub struct AssetArgs {
    /// Source image path
    #[arg(short = 'i', long = "input")]
    pub input: PathBuf,

    /// Output path relative to repo root (e.g. assets/mods/foo.webp)
    #[arg(short = 'o', long = "output")]
    pub output: PathBuf,

    /// Optional max width resize in pixels (preserves aspect ratio)
    #[arg(long = "max-width", default_value_t = 0)]
    pub max_width: u32,

    /// WebP/JPEG compression quality (1-100)
    #[arg(short = 'q', long = "quality", default_value_t = 85)]
    pub quality: u8,

    /// HTML file(s) to update with new asset and dimensions
    #[arg(long = "html", num_args = 0..)]
    pub html: Vec<String>,

    /// Old asset path to replace in target HTML files
    #[arg(long = "replace-src")]
    pub replace_src: Option<String>,

    /// Also update og:image, twitter:image, and JSON-LD image in target HTML files
    #[arg(long = "update-og")]
    pub update_og: bool,
}

fn optimize_image(
    src_path: &Path,
    dst_path: &Path,
    max_width: u32,
    quality: u8,
) -> Result<(u32, u32, u64), String> {
    let mut img = image::open(src_path).map_err(|e| format!("Failed to open image: {e}"))?;
    let (orig_w, orig_h) = img.dimensions();

    if max_width > 0 && orig_w > max_width {
        let new_h = ((orig_h as f64) * (max_width as f64 / orig_w as f64)).round() as u32;
        img = img.resize_exact(max_width, new_h.max(1), FilterType::Lanczos3);
    }

    if let Some(parent) = dst_path.parent() {
        fs::create_dir_all(parent).map_err(|e| format!("Failed to create directory: {e}"))?;
    }

    let ext = dst_path
        .extension()
        .and_then(|s| s.to_str())
        .unwrap_or("")
        .to_ascii_lowercase();

    match ext.as_str() {
        "webp" => {
            let encoder = webp::Encoder::from_image(&img)
                .map_err(|e| format!("WebP encoder error: {e}"))?;
            let mem = encoder.encode(quality.clamp(1, 100) as f32);
            fs::write(dst_path, &*mem).map_err(|e| format!("Failed to write WebP: {e}"))?;
        }
        "jpg" | "jpeg" => {
            let rgb = img.to_rgb8();
            let mut out_file =
                fs::File::create(dst_path).map_err(|e| format!("Failed to create JPEG: {e}"))?;
            let mut encoder = JpegEncoder::new_with_quality(&mut out_file, quality.clamp(1, 100));
            encoder
                .encode(
                    rgb.as_raw(),
                    rgb.width(),
                    rgb.height(),
                    image::ExtendedColorType::Rgb8,
                )
                .map_err(|e| format!("JPEG encode error: {e}"))?;
        }
        _ => {
            img.save(dst_path)
                .map_err(|e| format!("Failed to save image: {e}"))?;
        }
    }

    let (final_w, final_h) = img.dimensions();
    let dst_size = fs::metadata(dst_path).map(|m| m.len()).unwrap_or(0);
    Ok((final_w, final_h, dst_size))
}

fn update_html_references(
    root: &Path,
    html_paths: &[String],
    rel_output: &str,
    width: u32,
    height: u32,
    replace_src: Option<&str>,
    update_og: bool,
) -> Result<(), String> {
    let rel_clean = rel_output.replace('\\', "/");
    let rel_clean = rel_clean.trim_start_matches("./");
    let replace_clean = replace_src.map(|s| s.replace('\\', "/"));
    let replace_clean = replace_clean.as_deref().map(|s| s.trim_start_matches("./"));

    let escaped_src = regex::escape(rel_clean);
    let img_tag_re = Regex::new(&format!(r#"<img\b[^>]*\bsrc="{escaped_src}"[^>]*>"#)).unwrap();
    let width_re = Regex::new(r#"\bwidth="\d+""#).unwrap();
    let height_re = Regex::new(r#"\bheight="\d+""#).unwrap();
    let og_re = Regex::new(r#"(<meta\s+property="og:image"\s+content=")[^"]+(")"#).unwrap();
    let tw_re = Regex::new(r#"(<meta\s+name="twitter:image"\s+content=")[^"]+(")"#).unwrap();
    let ld_re = Regex::new(r#"("image"\s*:\s*")https://denoffao\.me/[^"]+(")"#).unwrap();

    for hp in html_paths {
        let p = if Path::new(hp).is_absolute() {
            PathBuf::from(hp)
        } else {
            root.join(hp)
        };
        let fname = p.file_name().and_then(|n| n.to_str()).unwrap_or("");
        if FROZEN_HTML.contains(&fname) {
            println!("[dentool asset] Skipping frozen page: {fname}");
            continue;
        }
        if !p.exists() {
            println!("[dentool asset] Warning: HTML file not found: {}", p.display());
            continue;
        }
        let Ok(orig) = fs::read_to_string(&p) else {
            continue;
        };
        let mut text = orig.clone();

        if let Some(old_src) = replace_clean {
            text = text.replace(old_src, rel_clean);
        }

        text = img_tag_re
            .replace_all(&text, |caps: &regex::Captures| {
                let mut tag = caps[0].to_string();
                if width_re.is_match(&tag) {
                    tag = width_re
                        .replace(&tag, format!(r#"width="{width}""#).as_str())
                        .into_owned();
                } else if tag.ends_with('>') {
                    tag.pop();
                    tag.push_str(&format!(r#" width="{width}">"#));
                }
                if height_re.is_match(&tag) {
                    tag = height_re
                        .replace(&tag, format!(r#"height="{height}""#).as_str())
                        .into_owned();
                } else if tag.ends_with('>') {
                    tag.pop();
                    tag.push_str(&format!(r#" height="{height}">"#));
                }
                tag
            })
            .into_owned();

        if update_og {
            let full_og = format!("https://denoffao.me/{rel_clean}");
            text = og_re
                .replace_all(&text, format!("${{1}}{full_og}${{2}}"))
                .into_owned();
            text = tw_re
                .replace_all(&text, format!("${{1}}{full_og}${{2}}"))
                .into_owned();
            text = ld_re
                .replace_all(&text, format!("${{1}}{full_og}${{2}}"))
                .into_owned();
        }

        if text != orig {
            fs::write(&p, text.as_bytes())
                .map_err(|e| format!("Failed to write {}: {e}", p.display()))?;
            println!("[dentool asset] Updated {fname} -> {rel_clean} ({width}x{height})");
        }
    }
    Ok(())
}

pub fn run(root: &PathBuf, args: AssetArgs) -> Result<(), u8> {
    if !args.input.exists() {
        eprintln!(
            "[dentool asset] Error: Input file does not exist: {}",
            args.input.display()
        );
        return Err(1);
    }

    let dst = if args.output.is_absolute() {
        args.output.clone()
    } else {
        root.join(&args.output)
    };

    let src_size = fs::metadata(&args.input).map(|m| m.len()).unwrap_or(0);
    let (w, h, dst_size) = match optimize_image(&args.input, &dst, args.max_width, args.quality) {
        Ok(res) => res,
        Err(e) => {
            eprintln!("[dentool asset] Error: {e}");
            return Err(1);
        }
    };

    let rel_out = dst
        .strip_prefix(root)
        .unwrap_or(&dst)
        .to_string_lossy()
        .replace('\\', "/");

    let saving_pct = if src_size > 0 {
        ((src_size as f64 - dst_size as f64) / src_size as f64) * 100.0
    } else {
        0.0
    };

    println!(
        "[dentool asset] Saved {rel_out} ({w}x{h}, {:.1} KB, {:+.1}% vs source)",
        dst_size as f64 / 1024.0,
        saving_pct
    );

    if !args.html.is_empty() {
        if let Err(e) = update_html_references(
            root,
            &args.html,
            &rel_out,
            w,
            h,
            args.replace_src.as_deref(),
            args.update_og,
        ) {
            eprintln!("[dentool asset] Error: {e}");
            return Err(1);
        }
    }

    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn update_html_references_syncs_dimensions_and_og_tags() {
        let dir = std::env::temp_dir().join("dentool_test_asset_refs");
        let _ = fs::create_dir_all(&dir);
        let page = dir.join("sample.html");
        fs::write(
            &page,
            r#"<meta property="og:image" content="https://denoffao.me/old.png"><img src="old.png" width="100" height="50">"#,
        )
        .unwrap();

        update_html_references(
            &dir,
            &["sample.html".to_string()],
            "assets/new.webp",
            1200,
            630,
            Some("old.png"),
            true,
        )
        .unwrap();

        let updated = fs::read_to_string(&page).unwrap();
        assert!(updated.contains(r#"https://denoffao.me/assets/new.webp"#));
        assert!(updated.contains(r#"src="assets/new.webp" width="1200" height="630""#));

        let _ = fs::remove_dir_all(&dir);
    }
}
