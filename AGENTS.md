# Project Rules and Instructions

## Legacy Files (Do Not Touch)
- **`ffvi-mods.html`**: This is a legacy page and must **never** be edited, deleted, or modified under any circumstances unless explicitly instructed by the user. Treat it as read-only / frozen.

## Architectural Guidelines & Transparency
- **No Pseudo-Dynamic Components**: Do NOT wrap static data into pseudo-dynamic Web Components or claim an architecture is "dynamic" when it relies on hardcoded static JS arrays.
- **Direct & Transparent Answers**: Always tell the user directly and plainly whether an asset or block is hardcoded static HTML, static JS, or truly fetched from an external source/API.
- **Avoid Unnecessary Abstractions**: Do not create or introduce custom element wrappers unless explicitly requested. Keep the code straightforward and avoid over-engineering.
- **Unreferenced Does Not Mean Redundant**: Never treat unreferenced files, images, or folders as redundant just because they are not currently linked in code. Only treat true duplicates or obsolete redirect/scratch files as redundant when asked.
## Forbidden Assets (Do Not Ever Use)
- **`assets/logus.png` and `assets/logus (Custom).png`**: This asset displays "FFVI ART OMNIA" and must **NEVER** be used anywhere on the website (especially never for Suikoden, Project Kyaro, or general project cards). Under no circumstances should this image be referenced, linked, or embedded.

## Static Search Index & Minified Asset Maintenance
- **Always Rebuild `assets/search-index.json`**: Whenever a new HTML page, project guide, mod entry (in `components.js`), or blog post (in `assets/blog/blog_data.js`) is added or substantially updated, **always run `npm run build-search`** (`node scripts/build-search-index.mjs`) before finishing so the static site-wide search index stays in sync.
- **Always Rebuild Minified Assets & Bump Cache Query Strings (`tools\site_build.bat`)**: All active HTML pages load `assets/obsidian.min.css?v=...` and `components.min.js?v=...`. Whenever `assets/obsidian.css` or `components.js` is edited, **always run `tools\site_build.bat`** (or `npm run site-build`) so minified assets, `?v=` cache-busting query strings, `sw.js`, `sitemap.xml`, and `assets/search-index.json` are all updated in one step.

## Blog & Article Writing Style
- **Human-Readable, Game-Grounded Prose**: Write blog posts and articles in regular, natural human language grounded in the actual game's world, locations, characters, and player experience (e.g. *Suikoden II* towns, rooms, items, and story moments).
- **Technical Depth Without Jargon Dumps**: Don't be afraid to include real technical details (function names, flags, Unity/Harmony hooks, or short code/log snippets) when they explain *why* something works or breaks — but always weave them into plain-English explanations rather than raw hex/bytecode or disassembly dumps.
- **Verify Historical / Engine Attribution**: Never assume leftover debug code or English comments in the *Suikoden I & II HD Remaster* Unity build (`GameAssembly.dll`) are from the original 1998 PS1 release unless verified; distinguish clearly between original PS1 assets/logic and later HD Remaster / Unity additions.

## Native Rust CLI Automation Toolkit (`tools\dentool.exe`)
All site build, audit, image optimization, and Nexus mod sync automation lives in the single native Rust CLI **`tools\dentool.exe`** (source: `tools\dentool\`). Never write ad-hoc Python scripts for these tasks — extend `tools\dentool\` (`cargo build --release --manifest-path tools\dentool\Cargo.toml` and copy `target\release\dentool.exe` to `tools\dentool.exe`) if a new feature is needed. Consult `tools/starthere.md` or run `tools\dentool.exe <subcommand> --help`:
- **`tools\dentool.exe build`** (`tools\site_build.bat` / `npm run site-build`): One-step cache-busting `?v=` bump across active HTML files, `sw.js` & `sitemap.xml` sync, and `npm run build` (CSS/JS minification + `assets/search-index.json`).
- **`tools\dentool.exe audit [--fix]`** (`tools\site_audit.bat` / `npm run audit`): Instant native sanity check for stray characters before `<!DOCTYPE html>`, forbidden assets (`logus.png`, `forup_291x.png` in meta tags), invalid Nexus slugs (`finalfantasyix`), missing local images, inconsistent `?v=` query strings, `.card-top-bar` tag clutter, and JSON-LD / Schema.org microdata.
- **`tools\dentool.exe asset`** (`tools\asset_tool.bat`): Native Lanczos3 image resizer & `.webp`/`.png`/`.jpg` optimizer (zero Python/Pillow dependency) that syncs `<img>` `width`/`height` and `og:image` / `twitter:image` / JSON-LD image tags in target HTML pages.
- **`tools\dentool.exe modsync`** (`tools\mod_sync.bat`): Parses saved Nexus Mods "My Content" HTML exports, copies new thumbnails to `assets/mods/`, and generates clean, concise Discord announcement posts.


