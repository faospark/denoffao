# Den of Fao — Native Rust CLI Automation Toolkit (`tools\dentool.exe`)

This folder contains the unified native Rust CLI **`dentool.exe`** (source in `tools\dentool\`) and its `.bat` convenience wrappers for **Den of Fao** (`denoffao.me`). Use `dentool.exe` (or the `.bat` wrappers) from the repository root (`e:\xampp\htdocs\denoffao`) instead of writing ad-hoc Python scripts.

Run `tools\dentool.exe --help` or `tools\dentool.exe <subcommand> --help` anytime for full option details.

---

## Quick Command Cheat Sheet

| Task | Command |
| :--- | :--- |
| **Rebuild CSS/JS + bump `?v=` cache + rebuild search index** | `tools\site_build.bat` *(or `tools\dentool.exe build` / `npm run site-build`)* |
| **Audit all HTML/JS for broken images, typos, or bad links** | `tools\site_audit.bat` *(or `tools\dentool.exe audit` / `npm run audit`)* |
| **Auto-fix stray text before `<!DOCTYPE html>`, `finalfantasyix` links & microdata** | `tools\site_audit.bat --fix` |
| **Convert a screenshot to `.webp` and update HTML `width`/`height`** | `tools\asset_tool.bat -i "shot.jpg" -o "assets/mods/new.webp" --html page.html` |
| **Parse a saved Nexus "My Content" HTML page & copy thumbnails** | `tools\mod_sync.bat --nexus-html "E:\Downloads\My Content.html" --copy-thumbs` |
| **Generate a clean Discord update announcement** | `tools\mod_sync.bat --discord --category suikoden --ids 14 18 17` |

---

## 1. `dentool build` (`tools\site_build.bat`)
**Purpose:** One-step build pipeline whenever you edit `assets/obsidian.css`, `components.js`, `assets/blog/blog_data.js`, or add/edit an `.html` page.

### What It Does Automatically
1. **Bumps `?v=` Cache Query Strings:** Updates `assets/obsidian.min.css?v=...` and `components.min.js?v=...` across all active `.html` files to today's date (`YYYYMMDD`), or increments to `YYYYMMDD-2`, `YYYYMMDD-3`, etc. if you build multiple times on the same day. *(Never touches frozen `ffvi-mods.html`.)*
2. **Syncs `sw.js` & `sitemap.xml`:** Adds any newly created `.html` page to `CORE_ASSETS` in `sw.js` and `<urlset>` in `sitemap.xml`.
3. **Runs `npm run build`:** Minifies `components.js` → `components.min.js` and `assets/obsidian.css` → `assets/obsidian.min.css` via `esbuild`, and rebuilds `assets/search-index.json`.

### Options & Examples
```powershell
# Standard build:
tools\site_build.bat

# Also force-increment CACHE_NAME in sw.js (e.g. denoffao-pwa-v7 -> v8):
tools\site_build.bat --bump-sw

# Set a specific ?v= version string manually:
tools\site_build.bat --version 20261205

# Only update ?v= strings, sw.js, and sitemap.xml without running npm build:
tools\site_build.bat --no-npm
```

---

## 2. `dentool asset` (`tools\asset_tool.bat`)
**Purpose:** Native Rust image optimizer (Lanczos3 resize + `.webp`/`.png`/`.jpg` encoding, zero Python/Pillow dependency) that syncs `<img width="..." height="...">` and OpenGraph/Twitter/JSON-LD preview tags in your HTML pages.

### Options
- `-i`, `--input <path>` *(Required)*: Path to the source image file.
- `-o`, `--output <path>` *(Required)*: Destination path relative to the repo root (e.g. `assets/mods/my-banner.webp`).
- `-q`, `--quality <1-100>`: WebP/JPEG compression quality (default: `85`).
- `--max-width <px>`: Optional maximum width in pixels (resizes proportionally using Lanczos3 if wider).
- `--html <file1.html> [file2.html ...]`: Target HTML file(s) where `<img>` `width` and `height` attributes should be synced.
- `--replace-src <old/path.png>`: Replaces an old image path with the new `--output` path inside the `--html` files before syncing `width`/`height`.
- `--update-og`: Also updates `<meta property="og:image">`, `<meta name="twitter:image">`, and JSON-LD `"image"` in the target `--html` files.

### Examples
```powershell
tools\asset_tool.bat -i "C:\Users\thefao\Desktop\shot.jpg" -o "assets/mods/kupo-engine-6.webp"
tools\asset_tool.bat -i "C:\Users\thefao\Desktop\raw-4k.png" -o "assets/mods/preview.webp" --max-width 1024 -q 85
tools\asset_tool.bat -i "C:\Users\thefao\Desktop\new-banner.jpg" -o "assets/mods/kupo-engine-6.webp" --html project-kupo-engine-6.html projects.html --replace-src "assets/mods/ffvi-old-ver-showcase.webp" --update-og
```

---

## 3. `dentool modsync` (`tools\mod_sync.bat`)
**Purpose:** Parses a saved Nexus Mods *"My Content"* HTML page to extract your latest mod order, stats, and thumbnails, and generates short, clean Discord announcement posts.

### Options
- `--nexus-html <path>`: Path to the saved Nexus Mods *"My Content"* `.html` file.
- `--copy-thumbs`: Copies any new or updated mod thumbnails from the saved `*_files/` companion folder directly into `assets/mods/`.
- `--discord`: Outputs a clean, ready-to-paste Discord markdown post.
- `--category`, `-c <cat>`: Filters mods by category (`suikoden`, `ffvi`, `ffix`, `ffpr`, `chrono`, `other`).
- `--ids <id1> [id2 ...]`: Specific Nexus Mod IDs to include in the Discord post, in the exact order listed.
- `--page-url <url>`: Announcement URL included at the top of the Discord post (default: `https://denoffao.me/recent-updates.html`).

### Examples
```powershell
tools\mod_sync.bat --nexus-html "E:\Downloads\My Content.html" --copy-thumbs
tools\mod_sync.bat --discord --category suikoden --ids 14 18 17
```

---

## 4. `dentool audit` (`tools\site_audit.bat`)
**Purpose:** Instant native sanity check across all active `.html` files, `components.js`, and `assets/blog/blog_data.js` to catch typos and regressions immediately.

### What It Checks
1. **Stray Text Before `<!DOCTYPE html>` or `<html>`**
2. **Forbidden & Legacy Assets** (`logus.png`, `logus (Custom).png`, `forup_291x.png` in `og:image`/`twitter:image`)
3. **Invalid Nexus Slugs** (`nexusmods.com/finalfantasyix/` → must be `finalfantasy9/`)
4. **Missing Local Images** referenced in `<img src="...">`
5. **Cache-Busting Consistency** (`?v=` across all active pages)
6. **Top-Bar Tag Clutter** inside `.card-top-bar .card-top-tags`
7. **JSON-LD & HTML5 Schema.org Microdata** (`itemscope` / `itemtype`)

---

## Rebuilding `dentool.exe` (If Extending It)
```powershell
cargo build --release --manifest-path tools\dentool\Cargo.toml
Copy-Item tools\dentool\target\release\dentool.exe tools\dentool.exe -Force
```
