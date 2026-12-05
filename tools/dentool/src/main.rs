mod asset;
mod audit;
mod build;
mod modsync;

use clap::{Parser, Subcommand};
use std::path::PathBuf;
use std::process::ExitCode;

pub const FROZEN_HTML: &[&str] = &["ffvi-mods.html"];
pub const REDIRECT_ONLY_HTML: &[&str] = &["update-project-kyaro-realignment.html"];

/// Resolve the Den of Fao repository root (contains index.html & package.json).
pub fn resolve_root() -> PathBuf {
    // 1. Check current working directory and its ancestors
    if let Ok(cwd) = std::env::current_dir() {
        for dir in cwd.ancestors() {
            if dir.join("index.html").is_file() && dir.join("package.json").is_file() {
                return dir.to_path_buf();
            }
        }
    }
    // 2. Check executable directory and its ancestors (e.g. tools/dentool.exe -> repo root)
    if let Ok(exe) = std::env::current_exe() {
        for dir in exe.ancestors() {
            if dir.join("index.html").is_file() && dir.join("package.json").is_file() {
                return dir.to_path_buf();
            }
        }
    }
    std::env::current_dir().unwrap_or_else(|_| PathBuf::from("."))
}

pub fn get_active_html_files(root: &PathBuf) -> Vec<PathBuf> {
    let mut files: Vec<PathBuf> = std::fs::read_dir(root)
        .into_iter()
        .flatten()
        .filter_map(|e| e.ok())
        .map(|e| e.path())
        .filter(|p| {
            p.is_file()
                && p.extension().and_then(|s| s.to_str()).map(|s| s.eq_ignore_ascii_case("html")).unwrap_or(false)
                && p.file_name()
                    .and_then(|n| n.to_str())
                    .map(|n| !FROZEN_HTML.contains(&n))
                    .unwrap_or(false)
        })
        .collect();
    files.sort();
    files
}

#[derive(Parser)]
#[command(
    name = "dentool",
    version,
    about = "Unified native Rust CLI toolkit for Den of Fao (build, audit, asset, modsync)"
)]
struct Cli {
    #[command(subcommand)]
    command: Commands,
}

#[derive(Subcommand)]
enum Commands {
    /// One-step build: bump ?v= cache strings, sync sw.js & sitemap.xml, and run npm run build
    Build(build::BuildArgs),
    /// Fast sanity, asset, link, schema & cache-version auditor
    Audit(audit::AuditArgs),
    /// Optimize/convert screenshots to WebP/PNG/JPG and sync HTML width/height & og:image tags
    Asset(asset::AssetArgs),
    /// Parse saved Nexus Mods 'My Content' HTML exports, copy thumbnails, and generate Discord posts
    Modsync(modsync::ModsyncArgs),
}

fn main() -> ExitCode {
    let cli = Cli::parse();
    let root = resolve_root();

    let result = match cli.command {
        Commands::Build(args) => build::run(&root, args),
        Commands::Audit(args) => audit::run(&root, args),
        Commands::Asset(args) => asset::run(&root, args),
        Commands::Modsync(args) => modsync::run(&root, args),
    };

    match result {
        Ok(()) => ExitCode::SUCCESS,
        Err(code) => ExitCode::from(code),
    }
}
