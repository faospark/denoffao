# Seasonal Winter & Holiday Engine (Archived)

Archived out of the active site bundle on **2026-12-27**.

## Files
- `seasonal-winter.js` — extracted from `components.js` (lines 314–1288). Includes:
  - Automatic calendar window (`Dec 1 – Jan 8`, auto-off `Jan 9`) and `?holiday=on` / `?holiday=off` override
  - Frosty the Snowman navbar mascot SVG
  - Vintage Santa & Christmas Tree banner SVGs
  - Desktop canvas snowfall & mobile/reduced-motion static CSS snow
  - Web Audio synthesized holiday music box medley (Silent Night, We Wish You a Merry Christmas, Jingle Bells)
  - Exposes `window.DenSeasonalWinter`
- `seasonal-winter.css` — extracted from `assets/obsidian.css` (lines 6149–6422). All `.winter-*` and `html[data-season="winter"]` rules.

## Left in place for easy re-enabling
- `index.html` line 157 still has the hidden placeholder:
  ```html
  <div id="winterHomeScene" class="winter-home-scene" hidden></div>
  ```

## How to restore next Christmas
1. Paste `seasonal-winter.js` back into `components.js` (right before `// SVG Icon Definitions`), or load it as a `<script>` before `components.min.js`.
2. Paste `seasonal-winter.css` back at the end of `assets/obsidian.css`.
3. Re-add the two optional hooks in `components.js`:
   - In the navbar template right after `<a href="index.html" class="nav-link vault-home-link">Home</a>`:
     ```js
     ${(typeof window !== 'undefined' && window.DenSeasonalWinter && window.DenSeasonalWinter.isActive()) ? window.DenSeasonalWinter.getFrostyMarkup() : ''}
     ```
   - In the SPA navigation handler right before `DenImageStrategy.enhanceImages`:
     ```js
     if (window.DenSeasonalWinter && typeof window.DenSeasonalWinter.mountHomeHolidayScene === 'function') {
       window.DenSeasonalWinter.mountHomeHolidayScene();
     }
     ```
4. Run `tools\site_build.bat` to rebuild minified assets, `?v=` cache-busting query strings, `sw.js`, `sitemap.xml`, and `assets/search-index.json`.
