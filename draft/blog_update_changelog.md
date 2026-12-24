# Project Update & Changelog Roundup (Nov – Dec 2026)

A consolidated changelog-style overview of recent updates across all active modding projects and save editors — ready to adapt or publish directly to your blog.

---

## 1. Suikoden I & II HD Remaster Mods

### PKCore (Nov 25 – Dec 24, 2026)

> **Starting point:** The last public PKCore release was the **2026-11-24** patch notes (covering Oct 15 – Nov 24). That release already included the Cook-Off scoring assistant, cook-off loop & cooldown removal, Clive/Final Boss Gauntlet replays, post-final-boss Leona & castle minigames, repeatable Guardian Deity statue rewards, War Battle formation sync, Save General Kiba, Battle Enemy HP display, Battle Camera Zoom, Memory Auto-Battle, Smart Healing, reusable & self-unbalance command runes, Character Range overrides, the base Bright Shield Rune enhancement, save slot party portraits, Disable UI Tips, borderless window mode, the cursor toggle, and the stability fixes. Everything below is **new since then**; where an entry builds on or fixes something from that release, it is marked **"Builds on Nov 24"**.

#### ⭐ December Release Highlights
1. **New Game+ for Both Games**: Suikoden I now has a native **New Game+** (brand new), and Suikoden II's has been expanded. Pick any cleared save from the title screen and carry over your Potch, storage, and character progression. Suikoden II also carries over cooking recipes, kill counts, and Suggestion Box progress.
2. **Change Settings Live, In-Game**: PKCore's options now live inside the game's own Settings menu — **35+ options in 9 languages** that apply instantly with no restart needed, including a one-switch **Sprite Mode** (`Smooth` / `Pixel`) and game-exclusive toggles tailored to **Suikoden I** and **Suikoden II**.
3. **Live Town Minimaps (Restored Cut Feature)**: Konami left an unfinished circular corner minimap buried in the game files that was never enabled in the retail release. PKCore finishes and revives it for both Suikoden I & II during town exploration — without touching the regular world map — and lets you toggle it live in Settings.
4. **Restored Unused Developer Debug Content (S1 & S2)**: Revives two developer leftovers that were partially stripped from the retail release — **Suikoden I's War Debug Boot Menu** (`F9` 9-battle launcher with live HD/Classic toggle and English titles) and **Suikoden II's Kyaro Town `Overlay_A12_Debug`** (opt-in joke patch granting the Bright Shield & Black Sword rune orbs).
5. **Expanded Suikoden I Event Viewer (with New Effects & Fixed Music)**: Added **8 extra chronological story scenes** to the Gallery Event Viewer — not just more scenes, but **new visual effects** (pulsing Gate Rune & Dragon Rune auras, floating True Rune emblems, and light-dissolve effects during the pre-finale field cutscene with the Liberation Army, Leknaat, and Joshua) and **Fixed Background Music** that no longer fades out and restarts between montage / vignette scenes. Both the effects and music fix apply in normal gameplay and inside the Event Viewer.
6. **Apple Party Switching (Suikoden I)**: **Apple can now switch your party** in Toran Castle HQ, so you no longer have to rely on Sanchez as the party organizer.
7. **Enhanced Save Menu**: Area thumbnails behind each save, an accurate Stars of Destiny count (with a gold `108/108`), distinct auto-save colors, and a much faster, smoother Save/Load screen.
8. **Auto-Battle & Smart Healing Expanded to Suikoden I**: **Memory Auto-Battle** and **Smart Healing** (previously S2-only) now work in **Suikoden I** as well — plus S2 fixes so self-targeted spells stay on the caster and Sacrificial Jizos aren't wasted.
9. **New Visual & Menu Touches (S1 & S2)**: **Enhanced Save Point Glow** (color-matched pulsing halo aura), **Enhanced Gallery submenu headers**, classic PS1 default window sets, a Unite attack box on the Stats menu, and world-only resolution scaling that keeps menus crisp.
10. **For Modders & Translators**: **Custom summon & HD magic effect textures are back** in Suikoden II (without the old stutter/crashes), zero-overhead portrait/dialog JSON hot-reload, community language packs (including custom fonts), custom object insertion for both games with day/night support, and lighter overlay-based texture fixes.

#### UI, Save/Load & In-Game Settings (S1 & S2)
- **Unified Live Sprite Mode (`SpriteMode`: `Smooth` / `Pixel`)** *(Dec 16–17)*: Consolidated the 4 separate Project Kyaro sprite/filtering/SMAA/post-processing options into a single live **`Sprite Mode`** toggle at the top of both the in-game Settings menu and Title Screen Settings 2 (localized in all 9 languages) — switching instantly between Project Kyaro HD sprites (`Smooth`) and original pixel sprites (`Pixel`) without restarting.
- **Full In-Game PKCore Settings Menu, 3-Way Live Launcher & Companion Mod Controls (`InGameSettingsUiPatch` + `LauncherSettings2UiPatch` + `BetaLauncherPatch`)** *(Dec 13–18)*:
  - **3-Way Live Launcher Switcher (`Default` / `Beta` / `PSP`)**: Added `BetaLauncherPatch`, a formal live-switchable **Beta Launcher** restoring the 5 unused beta launcher sprites from the game files (`PKCore/Textures/BetaLauncher/`), and moved **Launcher** into the regular Settings menu (`InGameSettingsUiPatch`) so you can switch live between **Default**, **Beta**, and **PSP** without restarting (plus `PSPLaucherPatch` fixes preventing vanilla header hover leaks and adding active glow sprite support).
  - **35+ Live In-Game Options (`InGameSettingsUiPatch`)**: Renamed `ButtonPromptSettingsUiPatch` to `InGameSettingsUiPatch` and exposed 35+ live, 9-language localized options directly in `UIConfigWindow` with instant runtime re-apply:
    - **UI, Visuals & World**: **Sprite Mode**, **Launcher** (`Default` / `Beta` / `PSP`), **Button Prompts**, **Save Point Color** (including `Continuous` and `Random` modes with sprite caching), **Save Point Glow** (`Enhanced` color-matched pulsing aura, `Vanilla`, or `Off` — default `Enhanced`), **Enhanced Save Window** (consolidating `ClassicSaveWindow` + `ShowSaveSlotPartyPortraits` + `ShowSaveSlotScreenshots`), **Minimal UI**, **Language Pack** (shown when packs are installed), **Classic Window Set**, **Colored Intro** & **Colored Flashbacks** (split into separate toggles), **Stats Unite Box**, **Dialog Box Size**, and **Scaled Down Menu**.
    - **World Map**: **World Map LUT**, **World Map Clouds**, **World Map Sunrays**, **Live Mini-Map**, and **Resolution Scale**.
    - **Battle**: **Battle Max HP**, **Enemy Level**, **Enemy HP**, **Memory Auto-Battle** (S1 & S2), **Smart Healing** (S1 & S2), **Large Encounter Mode** (S2), **Battle UI Tips**, **Battle Camera Zoom**, and **Battle Position**.
    - **Suikoden I**: **Apple Party Switch**, **Extra Event Viewer**, and **Additional Event Effects** (`EnableS1AdditionalEventEffects`).
    - **Suikoden II**: **Loop Cook-Off Matches**, **Cook-Off Cooldown** (`Off` / `Instant` / `Menu Board`), **Hai Yo All Seasonings**, **Rope Climb: Hold R1 = 6**, **Rope Climb: Winner Takes All**, **Independent Bath Upgrade**, **Repeat Statue Rewards**, **Keep Statue Assembled**, **Loop Clive's Quest**, **Loop Final Boss Gauntlet**, **Post-Game Leona**, **Post-Game Castle Minigames**, plus companion-mod rows for **NPC Bath Visitors** (`PKS2BathNPCPatch`) and **Kraken Family Dialogue** (`SquidFam`).
  - **Title Screen Settings 2 (`LauncherSettings2UiPatch`)**: Refactored `UIConfig2Window` to support multiple live rows, exposing **New Game+** (`EnableNewGamePlus`, unifying S1 & S2 New Game+ into one toggle) and **Sprite Mode** (`Smooth` / `Pixel`) directly on the Title Screen.
- **Stats Menu Unite Attack Info Box (`ShowStatsMenuUniteInfo`)** *(Dec 15)*: Adds a native-styled **Unite** window directly beneath the party list on the Stats menu (`UIMainStrengthMenu`) for both **Suikoden I & II**, cloning the active window frame and typography, pulling localized Unite and partner names from built-in game data, highlighting partners currently in the active party, deduplicating variants, and toggling live from the Settings menu.
- **Enhanced Save Menu (`Enhanced Save Window`)** *(Nov 20 – Dec 16)*: The Save/Load screens for both Suikoden I & II are now unified under a single **Enhanced Save Window** option in the in-game Settings menu. Here is how it evolved:
  - **Added**:
    - **Area Thumbnails** *(Dec 8)*: A backdrop image of your current location appears behind each slot — using the Templeton world map art by default, or your own custom S1/S2 textures.
    - **Star Count** *(Dec 12–14)*: Each slot shows your Stars of Destiny count, matching the game's own logic in both games (so a complete Suikoden II save correctly reads `108/108`), with the full `★ 108/108` line highlighted in gold.
    - **Auto-Save Slot Colors** *(Dec 14)*: Auto-save slots get their own header color so they are easy to tell apart from manual saves.
    - **Circular Scrollbar** *(Dec 16)*: A refined circular scroll indicator on the save windows.
  - **Performance**:
    - **Re-optimized Party Portraits** *(Builds on Nov 24, fixed Dec 23)*: The party portraits on each save slot, first released in the Nov 24 patch, now use a new, more efficient implementation. Portraits and thumbnails are cached to disk, removing scroll stutter and blank white squares after a soft reset, and duplicate/orphaned portrait containers are now cleaned up automatically.
    - **Faster Save/Load Menu** *(Dec 14, updated Dec 16)*: Save data is cached in memory and on disk (`BepInEx/cache/PKCore/SaveCache`), so the menu opens much faster. The cache refreshes instantly whenever you save or delete, and stays fully compatible with Suikoden Fix.
- **Live Circular Corner Minimap (Restored Unfinished Feature)** *(Dec 13–15, fixed Dec 23)*: Discovers and revives the unfinished circular corner minimap that Konami left unused in the game files (`Set01` inside `UI_Com_MiniMap`), bringing it to life during town exploration for both games while leaving the vanilla WholeMap untouched (toggleable live in Settings, now grouped under **World Map**). Also fixed free-roam flicker caused by ambient looping animations (such as Wakaba and L.C. Chan sparring in `vk03_00`).
- **Classic PS1 Default Window Sets** *(Dec 12, Dec 15)*: Non-destructively restores each game's original PS1 default window frame and colors without mutating save files, with live toggling from the Settings menu.
- **Elemental Rune Affinities Panel (S2)** *(Dec 24)*: Displays a native-styled panel below the equipped runes box on Suikoden II's Runes menu showing element icons and rank letters for all 8 elements.
- **Screenshot & Project Kyaro Colors Hotkeys + Toast Notifications** *(Dec 24)*: Press **Numpad `-`** for native PNG screenshots saved to `Screenshots/` (capturing the post-processed image when Project Kyaro Colors is active) and **Numpad `*`** to toggle Project Kyaro Colors live, with lightweight top-right toast notifications.
- **Built-In Project Kyaro Colors Preset (`ProjectKyaroColors`, off by default)** *(Dec 24)*: Brings the **Project Kyaro Colors** look (midtone clarity, S-curve contrast, and toned-down vibrance) directly into the game on every screen — **no ReShade install required**. Runs independently of Unity's ColorGrading, per-area LUTs, and `DisableLUT`.
- **Procedural CRT Filter Overlay (`CRTFilter`: `Off` / `Subtle` / `Classic` / `Heavy`, default `Off`)** *(Dec 24)*: Adds a live-switchable CRT overlay with scanlines, a subtle RGB aperture grille, and corner vignette across four presets without interfering with game cameras or UI input.
- **Enhanced Gallery Submenu Headers (`PSPGalleryEnhanced`)** *(Dec 24)*: Adds native-styled corner title headers to Gallery submenus using the game's own window background, frame, and font.
- **Battle-Scoped `DisableUITips` & In-Game Manual Support** *(Dec 13–15, fixed Dec 24 — Builds on Nov 24)*: Now toggleable live from Settings, the in-game Manual always shows its control tips even during battle, and UI tips now properly re-activate when allowed again instead of staying stuck hidden.
- **Manual Controls Page Matches Chosen Button Prompts (`GlobalControllerPromptPatch`)** *(Dec 14)*: Automatically swaps the in-game Manual's Controls page (`UIManual.GetPageImagePath`, page index 1) to the bundled console platform layout (`ps`, `ps5`, `xbox`, or `nsw`) matching your selected **Button Prompts** preset.
- **`ScaledDownMenu` Manual & S1 Party Change Scaling (`MenuScalePatch`)** *(Dec 14, Dec 16)*: Automatically counter-scales the in-game Manual (`UIManual`) back to full-screen when opened from the scaled-down in-game Settings menu (leaving the Title Screen untouched), and scales Suikoden I's Party Change (Add/Remove) `Q_window_c` list windows (`0.8x` via `S1_PartyChange_ScaleRoot`) without breaking window frame math.

#### Suikoden I Quality of Life, Story & Gallery Expansion
- **Suikoden I Native Title Screen New Game+** *(Dec 15, unified Dec 18)*: Detects cleared Suikoden I saves, adds a localized **`NEW GAME+`** option above `NEW GAME` on the Title Screen, lets you pick which clear save to import from, and carries over your Potch, Rock's storage (including appraisal status), and character progression — see the **New Game+ (S1 vs. S2)** comparison table below for full details.
- **Suikoden I Gallery Event Viewer Expansion (`S1EventViewerPatch` — 8 Added Scenes)** *(Dec 16–18)*: Expands the Suikoden I Event Viewer (`UIGallery01`) in chronological order with **8 additional story scenes** (slots `#4`–`#11`: *Mathiu Joins the Liberation Army*, *Gremio's Sacrifice at Soniere Prison*, *Tir's Final Duel with His Father*, *Ted's Sacrifice at Seek Valley*, *Futch's Journey to the Floating Garden*, *Sanchez's Betrayal at Shasarazade*, *Gremio's Revival (108 Stars)*, and *Joshua Helping Leknaat at the Final Battle*), with both DDS and PNG custom thumbnail support and JSON snapshot overrides.
- **Leknaat & Joshua Cutscene Visual Enhancement (`S1VaadBanishEffectPatch`)** *(Dec 16–18)*: Enhances the pre-finale field cutscene with the Liberation Army, Leknaat, and Joshua (`vaad`, in both normal gameplay and the Event Viewer, toggleable via `EnableS1AdditionalEventEffects`) with pulsing Gate Rune & Dragon Rune auras, floating True Rune emblems, light-dissolve effects on Windy's summoned monsters, and fixed submap transitions between `VAAD_MAP_MONSTERS` and `VAAD_MAP_CASTERS`.
- **Suikoden I Fixed Background Music for Montages / Vignettes (`S1NightMontageBgmPatch`)** *(Dec 18)*: Fixes the music fading out and restarting between montage / vignette scenes — the BGM now plays continuously across transitions instead of resetting each time, in both normal gameplay and the Event Viewer (controlled under `EnableS1AdditionalEventEffects`).
- **Suikoden I Apple Party Switching (`EnableS1ApplePartySwitch`)** *(Dec 16)*: No more depending on Sanchez as your party organizer — Apple in Toran Castle HQ now opens the native party-switching menu right after her normal dialogue (in addition to Mathiu and Sanchez), safely guarded so story cutscenes and Seika recruitment are never disrupted.
- **Suikoden I Unused War Debug Boot Menu (`EnableS1WarDebugBootMenu`, off by default)** *(Dec 23)*: Restores access to Suikoden I's unused 9-battle War Debug Boot Menu (`F9` to toggle in-game) with a live **HD / Classic** switch, English battle titles, and a clean return to the Title screen after finishing a fight instead of soft-locking.

#### Battle, Runes & Character Rebalancing (S1 & S2)
- **Character Stat Growth Rebalancing (S2)** *(Dec 11)*:
  - **Female Combatant Growth Boost**: Adjusts growth curves across all 23 female combatants (bringing Nanami's POW/HP on par with Riou, +1 HP tier, minimum DEF tier 4) with safe save self-correction on load.
  - **Low-Tier Character Stat Growth Rebalance**: Improves curves for Suikoden II's 10 weakest fighters (Chuchara, Tuta, all 5 Flying Squirrels, Hai Yo, Hoi, Gabocha), fixes Konami's vanilla Lv 80+ growth-type-14 index bug, and self-corrects existing saves.
- **Rune Enhancements & Unlocks**:
  - **Alert Rune Enhancement & Purple Dual Aura (S2)** *(Dec 24)*: Suikoden II's **Alert Rune** now works like the **Fury Rune** — granting **Awakened** immediately on **Turn 1** for the entire battle. Equipping **both Fury and Alert** keeps both **Berserk** and **Awakened** active together with a **purple pulsing battle aura**.
  - **Bright Shield Rune Enhancement (S2)** *(Dec 10, fixed Dec 13, descriptions updated Dec 24 — Builds on Nov 24)*: Riou's Bright Shield affinity is promoted to **Rank A** (+40% damage/healing), Battle Oath Awakened/Anger buffs stack cleanly together, and all 8 languages now show updated in-game Rune/Battle descriptions matching the enhanced spells (while respecting custom language pack overrides).
  - **Medicine Rune + Dragon Incense Synergy (S2)** *(Dec 14)*: Allows the Medicine Rune (e.g. Tuta) to auto-trigger equipped **Dragon Incense** (party-wide, unlimited, never consumed), prioritizing `Dragon Incense > Mega Medicine > Medicine`.
  - **Hero True Rune Spell Unlock (S1 & S2)** *(Dec 10)*: Optional toggle (off by default) unlocking all 4 spell slots on Tir's Soul Eater and Riou's Bright Shield Rune in memory without modifying save flags.
  - **Command Rune Fixes (S2)** *(Dec 13, Dec 15 & Dec 23 — Builds on Nov 24)*: Reusable/self-unbalance command runes now work correctly in every language, Oulan no longer shows a phantom `[3]` status icon, and **Remove Command Rune Self-Unbalance** now blocks only self-inflicted Unbalance on the caster's turn so enemies can still Unbalance your characters normally.
  - **Memory Auto-Battle Expanded to S1 & Target/MP Fixes (S1 & S2)** *(Dec 23 — Builds on Nov 24)*: **Memory Auto-Battle** now works in **Suikoden I** as well as Suikoden II, remembering each character's last Attack, Defend, or Magic/Rune action across battles. In Suikoden II, self-targeted runes/spells stay aimed at the caster instead of redirecting to enemies, and special direct-ID spells fall back to Attack when Level 4 MP is empty.
  - **Smart Healing Expanded to S1 & Jizo Protection (S1 & S2)** *(Dec 23 — Builds on Nov 24)*: Smart After-Battle Healing now also works in **Suikoden I** (using Antitoxin, Medicine, and Mega Medicine from personal inventories), and in **Suikoden II** no longer consumes **Sacrificial Jizos**.
  - **Large Encounter Mode (S2)** *(Dec 23, updated Dec 24)*: New live Settings toggle (**Normal** / **Increased** 75% for 5–6 enemies / **Highest** largest formation available in the area) without touching scripted or boss battles.
- **Character Range Fix (S2)** *(Dec 13 — Builds on Nov 24)*: Fixed overlapping character IDs in the Medium-range overrides so unrelated characters (Nina, Oulan, Lo Wen, Hoi) are no longer affected.

#### Suikoden II Story, Castle HQ & Minigames
- **Save General Kiba — Follow-up Fixes & Polish** *(Nov 26 – Dec 1 — Builds on Nov 24)*:
  - **Golden Glow Effect** *(Nov 26)*: A warm golden "Sign of Forgiveness" glow now surrounds Kiba during the Mercenary Fortress Ruins scene, so it is clear why he survives.
  - **More Reliable HQ Return** *(Nov 26)*: Kiba now reappears in his usual Dunan Castle HQ spots (4F War Room and 3F HQ) more reliably after the Mercenary Fortress.
  - **Survival Dialogue Timing** *(Nov 26)*: His survival dialogue is now applied as soon as the 108 Stars are recruited, so it no longer depends on story timing.
  - **Epilogue Dialogue** *(Nov 29)*: Kiba now has his own line before the final battle and a separate *"The war is finally over"* line after the Beast Rune is defeated, in all 9 languages.
  - **Text Polish** *(Dec 1)*: Kiba's dialogue lines were re-wrapped and tidied across all 9 languages so they fit the text boxes cleanly.
- **Squirrel Squad Ending Cards** *(Dec 2)*: Adds full epilogue ending cards for recruited bonus squirrels (Makumaku, Mikumiku, Mekumeku, Mokumoku) right after Mukumuku across all 9 languages.
- **Independent Castle Bathhouse Upgrade** *(Dec 14)*: Computes Castle Bathhouse remodel tiers (`32` / `63` / `101`, preserving the 21-visit 5th secret bath) independently of Castle HQ level by counting all recruits including non-Stars (`1..125`).
- **Rope Climbing Minigame Enhancements** *(Dec 12)*: **Hold `R1` to Always Roll 6** (player turns only) and **1st Place Winner Takes All** (awards 1st, 2nd, and 3rd prizes in sequence).
- **Cook-Off Suite Improvements** *(Nov 27–29, fixed Dec 23 — Builds on Nov 24)*: The scoring assistant now marks all 18 special gamble dishes with `!` and applies the game's off-course penalty on the internal `x20` scale (matching the game's true expected points instead of rounding down too harshly); keeps the bottom course summary window clean vanilla; new **Menu Board** cooldown mode ("Today's Special" starts the next match on demand); **All Seasonings in Memory** at Hai Yo's Kitchen; and a fix for Tetsu's bathhouse being deactivated after beating Jinkai (with automatic repair for affected saves).
- **Kyaro Town Developer Debug Runes Joke Patch (`EnableKyaroDebugRunes`, off by default)** *(Dec 14)*: Opt-in joke patch restoring Kyaro Town (`va12`)'s unused `Overlay_A12_Debug` granting Bright Shield & Black Sword orbs.

#### New Game+ (S1 vs. S2)
- **Unified New Game+ Toggle (S1 & S2)** *(Nov 29, Dec 1, Dec 13, Dec 15, unified Dec 18, fixed Dec 23)*: A single **New Game+** toggle on Title Screen Settings 2 covers both games. Once you have a cleared save, a localized **`NEW GAME+`** option appears right above `NEW GAME` and opens the Save/Load screen so you can choose which save to carry over from (works with both Suikoden Fix decrypted saves and standard saves). Cancelling out of the save picker now reliably restores the Title Screen menu and focuses **NEW GAME+**, and Suikoden II's Black Sword Rune ID was corrected (`10` -> `14`) so it is stripped properly. Story progress, event flags, and recruitments always reset so you can replay the full story and collect the 108 Stars from scratch.
- **What Transfers — Suikoden I vs. Suikoden II**:

| What Carries Over | Suikoden I | Suikoden II |
| :--- | :--- | :--- |
| **Potch (Money)** | Yes | Yes |
| **Storage / Warehouse** | Yes — Rock's storage **plus appraisal status** | Yes — Castle warehouse items & remaining uses |
| **Character Progression** | Yes — levels, EXP, HP/MP, stats, and personal gear/items (KO'd characters are restored to full HP) | Yes — levels, EXP, HP/MP, stats, equipped armor, and held items |
| **Weapons & Runes** | Yes — weapon level, socketed weapon rune pieces, and equipped rune (including rune level & EXP); keeps each character's default weapon | Yes — weapon level, attached weapon rune, and equipped runes |
| **Kill Count** | Not transferred | **Yes** — carried over per character |
| **Cooking Recipes** | N/A | **Yes** — unlocked recipes carry over separately from story events |
| **Suggestion Box Letters** | N/A | **Yes** — letter progress carries over (cooldown timers and unread status start fresh) |
| **Story-Granted True Runes** | **Soul Eater** is removed from Tir so the inheritance scene in Gregminster plays normally | **Bright Shield** and **Black Sword** are removed so they unlock naturally during the story |
| **DLC Prompts on New Game** | Skips the DLC offer and giveaway prompts during New Game+ startup | Skips the DLC offer and giveaway prompts during New Game+ startup |


#### Localization, Custom Objects, Portraits, Display & Performance (S1 & S2)
- **Community Custom Language Packs, Auto-Matching, In-Game Settings Selector & One-Shot Text Dumper (`CustomLanguagePackPatch` & `LanguageTextDumpPatch`)** *(Dec 18, Dec 23–24)*: Added a zero-overhead community translation pack loader (`PKCore/Languages/{packFolder}/` with `manifest.json` including `BaseLanguage`, `text_gsd1/gsd2/add.json`, optional `settings_ui.json`, and custom `.ttf`/`.otf` fallback/replacement fonts for scripts like Thai, Vietnamese, or Cyrillic), automatic built-in language matching (`auto` mode), an in-game **Language Pack** Settings row (visible when packs exist, keeping the vanilla launcher Language Select screen 100% untouched), a one-shot `DumpAllLanguageTexts` Addressables text dumper, and `custom_language_packs_guide.md`.
- **Suikoden I & II Visual Custom Object Insertion + Day/Night & Submap Support** *(Dec 16–17)*: Added visual custom object insertion for **Suikoden I** (`S1CustomObjectTexture.json`), split per-game JSON configs (`S1` / `S2` with backwards-compatible fallback), added `NightTexture` and `TimeOfDay` (`Day`/`Morning`, `Night`, `Any`) live day/night transitions, submap-specific injection, duplicate-injection guards on cached reloads, and a full `custom_objects_guide.md`.
- **Lighter Texture Fixes via Custom Object Insertion** *(Nov 25 – Dec 18 — Texture packs, released outside the repo)*: Many map texture fixes that used to replace an entire, very large map texture have been reworked. Using the returned custom object insertion (now available again for the game's Unity elements), huge textures are replaced with much smaller overlay textures that only cover the specific area being fixed. This keeps the fixes lighter and smaller to download, and the full-size replacement is only used when a map genuinely needs it.
- **Multi-Language Custom NPC Portrait System (All 8 Languages) & JSON Hot-Reload** *(Dec 14, updated Dec 24)*: Language-agnostic text ID normalization, embedded 8-language `PortraitNameAliases.json` (generated via `suikotool aliases`), centralized `S1SpeakerNames.json` / `S2SpeakerNames.json`, decoupled `@` / `#<id>@` speaker & portrait syntax, S1 expression variants, path-keyed `Dictionary<string, Sprite>` caching, and zero-overhead `FileSystemWatcher` hot-reload for dialog/speaker/portrait JSON files in `PKCore/Config/` and `PKCore/00-Mods/`.
- **Suikoden II HD Magic & Summon Effect Textures Are Back (`S2MagicEffectTexturePatch`)** *(Dec 24)*: **Custom summon textures are supported again** in Suikoden II — texture packs can once more replace the textures and sprites used by HD magic and summon spells (e.g. `Eff_tex_Summon_*`) as soon as they load, cleanly and without the stutter or crashes from the old removed `SummonMonitor` hooks, with optional texture-name logging via `LogReplaceableTextures`.
- **World-Only Render Scaling with Native UI (`ResolutionScale`)** *(Dec 13, fixed Dec 23)*: Renders active 3D/world cameras to a scaled offscreen `RenderTexture` (`0.5`–`2.0`) while keeping all UI, menus, and portraits at 100% native resolution, with `WorldToScreenPoint` alignment for floating battle UI. Fixed overlay/effect cameras during flashbacks (such as `NoFilterCamera`) hiding dialogs or wiping the world to black via two-pass UI depth sorting and HDR handling.
- **Borderless Taskbar Fix** *(Dec 13 — Builds on Nov 24)*: Full-monitor borderless windows now let Windows auto-hide the taskbar, while smaller custom-sized windows stay floating.

#### Architecture, Consolidation & Bug Fixes
- **Event-Driven Patch Modernization & Zero-Reflection** *(Dec 13)*: Eliminated 10 per-frame `Update()` / `GameObject.Find` polling loops in favor of native Harmony hooks (fixing a `UIGallery02` sprite leak), de-reflected `WarAbilityPatch` & `S2CustomObjectInsertionPatch` (plus improved custom object transform handling), hooked `TextMasterData.CurrentLanguage` directly, and upgraded `EnableDebugMenu2` to native `Dbg.isDispMenu` / `DebugMenuRoot`.
- **Diagnostics Configuration Consolidation & Cleanup** *(Dec 18)*: Streamlined `[zz - Diagnostics]` from 11 entries down to 4 non-overlapping toggles (`DetailedLogs`, `LogReplaceableTextures`, `LogTextIDs`, `DumpAllLanguageTexts`), removed orphaned/superseded entries and legacy `cimgui` artifacts, and updated `configuration_guide.md`.
- **Plugin Consolidation & Migrations** *(Nov 20, Dec 14)*: Folded `PKBattlePatch`, `PKButtonPrompts`, and `PKReplayPlus` back into `PKCore` for a single-DLL install (with legacy DLL detection), and transferred **Rockaxe Castle Dungeon Escape Talisman (`vi06`)** out of `PKCore` into standalone `PKOpenPaths`.

---

### Companion Suikoden Mods (Post-Release & Unpublished Updates)
- **PKRecruitmentPatch *(Dec 15 & Dec 23–24 updates)***:
  - **Recruit the Other Toran General (Kasumi or Valeria) at the Dojo**: After completing the Gregminster Palace choice, the general you didn't pick (**Kasumi** or **Valeria**) now appears in the Castle HQ Dojo (`vk03_00`) so you can recruit both — complete with their native Dojo greeting, Star of Destiny fanfare, Riou's celebration pose, join banner, and normal Dojo dialog restored afterward.
  - **Suikoden Fix Compatibility (`BetterLeonaPatch`)**: Fixed recruitment detection and flag writes so Suikoden Fix's temporary `BetterLeonaPatch` flag spoofing can never misdetect or undo Kasumi's or Valeria's recruitment.
  - **Authentic Recruitment Fanfares** *(Dec 23–24)*: Riou now performs his full spin and celebration pose during recruitment scenes for the Flying Squirrels, Gabocha, and Valeria/Kasumi at the Dojo — matching vanilla Star of Destiny recruitments.
  - **Lebrante's Shop Recruitment** *(Dec 15)*: Adjusted Lebrante's shop talk requirement so his recruitment triggers reliably.
  - *Technical*: `ValeriaKasumiDojoPatch` reads and writes raw `GAME_WORK.chara_flag` (`0x46 = 70`) directly instead of calling `G2_cha_flag` (preventing `BetterLeonaPatch` `__state = 0` overwrites), scoped strictly to `vk03_00` and gated by `event_flag[62] & 0x04`. Consolidated `MACHICON.EventInit` hooks into a single `MapEventPatchDispatcher` *(Dec 23)* for cleaner dispatch and lower map-load overhead, and updated choreography bytecode in `FlyingSquirrelsTransplantPatch`, `GabochaRecruitmentPatch`, and `ValeriaKasumiDojoPatch`.
- **PKTenzanPassPatch (`v1.0.2`) *(Dec 18–19)***:
  - **Normal Loot Preserved with Cyclone Rune Drops**: Enemies in Tenzan Pass no longer lose their regular drops when the Cyclone Rune drops from battle.
  - *Technical*: Updated map transition and Cyclone Rune drop handling in `TenzanPassEncounterPatch`.
- **PKS2BathNPCPatch *(Dec 17–18 follow-ups)***:
  - **No More Bathhouse Crashes & Live Settings Toggle**: Fixed crashes when visiting the bathhouse with non-combatant NPC guests and ensured your original combat party is properly restored when leaving the bath. The mod can also now be toggled live from `PKCore`'s in-game Settings menu.
  - *Technical*: Avoided patching `G2_chara_mp`, restored the original combat party before `FuroEnd`, and ensured hooks stay installed cleanly. Also added a reverse-engineering white paper on Suikoden II's cut bathhouse NPCs.
- **SquidFam — Kraken Patch *(Dec 17–18 follow-ups)***:
  - **Kraken Family Ending Cards**: Recruited Abizboah, Rulodia (with a Star badge when `RulodiaAsStar` is enabled), and Chuchara now receive their own epilogue ending cards in 8 languages, coexisting cleanly alongside `PKCore`'s Squirrel Squad ending cards without duplicating Makumaku.
  - **End-of-Credits Crash Fix**: Fixed a crash at the end of the credits roll and added automatic self-healing for beast-star tracking on map load.
  - *Technical*: Updated `KrakenEndingCardsPatch` (`end_dat5`, fixed off-by-one slot offset), removed the unstable `G2_SYS.SyukuseiChk` leaf-function detour, moved beast-star adjustments to `CountJoinMembers_Postfix`, and added `l_mon_no` reconciliation. *(All core `v1.3.0` recruitment, fanfare, and 8-language dialogue changes already published on `recent-updates.html`.)*
- **PKOpenPaths (`v1.1.0`) *(Dec 14–16)***:
  - **Early Kyaro Big Tree Treasure & Rockaxe Escape Talisman**: Lets you claim the hidden treasure behind Kyaro's Big Tree early, and adds the Rockaxe Castle Escape Talisman (now supporting both `vi06` and `vi08`) for easier dungeon exits.
  - *Technical*: Added `KyaroTreeTreasurePatch` and `RockaxeEscapeTalismanPatch` (transferred out of `PKCore`).
- **PKRuneSagePlus (`v1.1.0`) *(Nov 12)***:
  - **Remote Rune Master & Elemental Weapon Pieces**: Adds Remote Castle Rune Master access in Suikoden I (`Right Stick Down` / `F7`, migrated from `PKCore`) and stocks all 5 socketable Elemental Weapon Pieces in Jeane's Level 1 shop.

---

## 2. Save Editors

### KupoRecords — Final Fantasy IX Save Editor (Nov 2026)

- **Dual-Format Rust Editor (`egui`/`eframe`)**: Full round-trip editing for both **Vanilla FFIX** (`SavedData_ww.dat`, AES-256-CBC) and **Memoria Extended Saves** (22+ modded characters, custom items, `pa_extended`/`sa_extended`, `rareItemsEx`, Tetra Master / Triple Triad rules, Canon ATE tracking, Autosave block support, 6 themes, and automatic `KupoBackups/` snapshots).
- **Recent Highlights**:
  - Fixed cumulative Magic Stones calculation and added `KupoGemSATweak` `AbilityCostMode` support.
  - Added scrollable Memoria extended slots (`Slot 11+`), compact autosave cards, Mod Source column on ability tables, and 1–4 active party member support without false warnings.
  - Upgraded UI responsiveness across Active Mods, Story & Progression, World State, and Settings tabs, plus full-card drag-and-drop party reordering, font filter search with emergency reset, and a save overwrite confirmation modal.

---

## 3. Unreleased / Work-in-Progress & Experimental Projects

### RomSagaMinstrelTweaks — Romancing SaGa: Minstrel Song Remastered *(Dec 6–7, 2026 — WIP)*

- **Project Rebrand**: Expanded and renamed from `RomSagaMinstrelSongButtonPrompts` to **`RomSagaMinstrelTweaks`** (`com.romsagaminstrelsong.tweaks`, BepInEx 6 IL2CPP) as its scope moved beyond button prompts into framerate and QoL enhancements.
- **60+ FPS Transform & Skeleton Interpolation** *(Dec 7)*:
  - Added Unity-side 60+ FPS Transform interpolation (`TransformInterpolator.cs`) to smooth out the 30 Hz PS2-era overworld/gameplay camera and 3D objects.
  - Added optional **Skeletal Bone Interpolation (`InterpolateSkeletons`)** for smoother 60+ FPS walk, run, and idle animations.
  - Added a live **`F10`** hotkey (`HotkeyToggleInterpolation`) to toggle interpolation on/off in real time during gameplay.
- **Live Metrics Overlay** *(Dec 7)*: Added a toggleable on-screen performance and interpolation metrics overlay (`ShowMetricsOverlay` / `HotkeyToggleOverlay`).
- **Controller Button Prompts Foundation**: Retains full multi-style button prompt overrides (`PS4`, `PS5`, `Switch` with native Nintendo A/B & X/Y layout, `XboxOne`, `Steam`, `Keyboard`, `Auto`), dynamic TextMeshPro tag patching, smart KBM/gamepad switching, live config hot-reload, and **`F9`** on-the-fly style cycling.

---

### TR123 OpenGL-to-D3D11 Translator (`TR123translate`) *(Dec 2–3, 2026 — Experimental)*

- **Custom `opengl32.dll` Wrapper for *Tomb Raider I–III Remastered***: Translates the game's OpenGL 3.2 Core calls and 695 embedded GLSL 150 shaders into **native Direct3D 11 + HLSL** (with persistent on-disk `tr123_shader_cache`) so ReShade and D3D11 overlays work natively without OpenGL.
- **Built-In GPU Resolution Scaler (`tr123_d3d11.ini`)**: Configurable internal render scale (default `75%`) or custom width/height, 4 GPU upscale filters (**Bilinear**, **Nearest**, **Bicubic**, and **AMD CAS** with adjustable sharpness), native desktop SwapChain presentation, Borderless Fullscreen override, and VSync control.

---

### MyProjectDock *(Nov 29, 2026 — WIP)*

- **Native Windows Desktop Dock**: Lightweight RocketDock-inspired launcher built in **C# & WPF (.NET 10)** (~35–50 MB RAM, DirectX hardware accelerated) featuring 60 FPS parabolic icon magnification, dynamic auto-expansion, Windows taskbar collision avoidance, mouse-responsive pop-to-top, multi-monitor & free-floating placement, drag-and-drop shortcut creation, and integrated Clock/Calendar + Open-Meteo Live Weather widgets.

---

## 4. Tooling & Site Updates

### Modding Tooling & Vortex Extension
- **`suikotool.exe` — Unified Native Rust Modding CLI** *(Nov 30)*: Replaced all legacy Python reverse-engineering scripts with a single fast native Rust CLI (`sym`, `disasm`, `scan`, `mobo`, `meta`, `save`, `index`) backed by SQLite `symbols.db` (<5ms symbol/IL2CPP lookups) and parallel memory-mapped scanning of `GameAssembly.dll`.
- **Suikoden I & II HD Remaster Vortex Extension (`v1.0.2`)** *(Nov 26)*: Updated the Nexus Mods Vortex game support extension for *Suikoden I and II HD Remaster*.

### Den of Fao (`denoffao.me`) Website Updates *(Nov 28 – Dec 16, 2026)*
- Added dedicated project pages for **ECR Enhanced**, **KupoRecords**, and the **Suikoden I & II Save Editors** (`Bright Shield` & `Soul Eater`), overhauled the responsive navigation menu & JRPG Command Window button system, updated `recent-updates.html` with custom banners, fixed PJAX search modal closing & Service Worker offline fallback, and hardened `dentool`.
