# Project Update & Changelog Roundup (Nov – Dec 2026)

A consolidated changelog-style overview of recent updates across all active modding projects and save editors — ready to adapt or publish directly to your blog.

---

## 1. Suikoden I & II HD Remaster Mods

### PKCore (Nov 20 – Dec 18, 2026)

#### UI, Save/Load & In-Game Settings (S1 & S2)
- **Unified Live Sprite Mode (`SpriteMode`: `Smooth` / `Pixel`)** *(Dec 16–17)*: Consolidated the 4 separate Project Kyaro sprite/filtering/SMAA/post-processing options into a single live **`Sprite Mode`** toggle at the top of both the in-game Settings menu and Title Screen Settings 2 (localized in all 9 languages) — switching instantly between Project Kyaro HD sprites (`Smooth`) and original pixel sprites (`Pixel`) without restarting.
- **Full In-Game PKCore Settings Menu, 3-Way Live Launcher & Companion Mod Controls (`InGameSettingsUiPatch` + `LauncherSettings2UiPatch` + `BetaLauncherPatch`)** *(Dec 13–18)*:
  - **3-Way Live Launcher Switcher (`Default` / `Beta` / `PSP`)**: Added `BetaLauncherPatch`, a formal live-switchable **Beta Launcher** restoring the 5 unused beta launcher sprites from the game files (`PKCore/Textures/BetaLauncher/`), and moved **Launcher** into the regular Settings menu (`InGameSettingsUiPatch`) so you can switch live between **Default**, **Beta**, and **PSP** without restarting (plus `PSPLaucherPatch` fixes preventing vanilla header hover leaks and adding active glow sprite support).
  - **35+ Live In-Game Options (`InGameSettingsUiPatch`)**: Renamed `ButtonPromptSettingsUiPatch` to `InGameSettingsUiPatch` and exposed 35+ live, 9-language localized options directly in `UIConfigWindow` with instant runtime re-apply:
    - **UI, Visuals & World**: **Sprite Mode**, **Launcher** (`Default` / `Beta` / `PSP`), **Button Prompts**, **Save Point Color** (including `Continuous` and `Random` modes with sprite caching), **Enhanced Save Window** (consolidating `ClassicSaveWindow` + `ShowSaveSlotPartyPortraits` + `ShowSaveSlotScreenshots`), **Minimal UI**, **Classic Window Set**, **World Map Clouds**, **World Map Sunrays**, **Colored Intro & Flashbacks**, **Color Grading LUT**, **Live Mini-Map**, **Resolution Scale**, **Stats Unite Box**, **Dialog Box Size**, and **Scaled Down Menu**.
    - **Battle**: **Battle Max HP**, **Enemy Level**, **Enemy HP**, **Battle UI Tips**, **Battle Camera Zoom**, and **Battle Position**.
    - **Suikoden I**: **Apple Party Switch**, **Extra Event Viewer**, and **Additional Event Effects** (`EnableS1AdditionalEventEffects`).
    - **Suikoden II**: **Memory Auto-Battle**, **Smart Healing**, **Loop Cook-Off Matches**, **Cook-Off Cooldown** (`Off` / `Instant` / `Menu Board`), **Hai Yo All Seasonings**, **Rope Climb: Hold R1 = 6**, **Rope Climb: Winner Takes All**, **Independent Bath Upgrade**, **Repeat Statue Rewards**, **Keep Statue Assembled**, **Loop Clive's Quest**, **Loop Final Boss Gauntlet**, **Post-Game Leona**, **Post-Game Castle Minigames**, plus companion-mod rows for **NPC Bath Visitors** (`PKS2BathNPCPatch`) and **Kraken Family Dialogue** (`SquidFam`).
  - **Title Screen Settings 2 (`LauncherSettings2UiPatch`)**: Refactored `UIConfig2Window` to support multiple live rows, exposing **New Game+** (`EnableNewGamePlus`, unifying S1 & S2 New Game+ into one toggle) and **Sprite Mode** (`Smooth` / `Pixel`) directly on the Title Screen.
- **Stats Menu Unite Attack Info Box (`ShowStatsMenuUniteInfo`)** *(Dec 15)*: Adds a native-styled **Unite** window directly beneath the party list on the Stats menu (`UIMainStrengthMenu`) for both **Suikoden I & II**, cloning the active window frame and typography, pulling localized Unite and partner names from built-in game data, highlighting partners currently in the active party, deduplicating variants, and toggling live from the Settings menu.
- **Save/Load Overhaul, Caching & Scrollbar Polish** *(Nov 20 – Dec 16)*:
  - **RAM & Disk Save Cache (`SaveLoadCachePatch`)** *(Dec 14, updated Dec 16)*: Caches decoded save JSON in RAM and `BepInEx/cache/PKCore/SaveCache` with file timestamp/size validation, instant invalidation on save/delete, and full compatibility with `Suikoden Fix`'s `EditSavePatch.Load`.
  - **Party Portraits, Area Thumbnails, Auto-Save Header Colors & Circular Scrollbar** *(Nov 20, Dec 8, Dec 14, Dec 16)*: Persistent disk thumbnail caching (`thumb_{id}`) eliminating scroll stutter, area/location backdrop thumbnails behind each save slot (Templeton World Map art or custom S1/S2 textures), distinct header coloring for auto-save slots (`Img_Line_No_Custom`), and a refined circular scrollbar indicator on save windows.
  - **Star Count Accuracy & 108-Star Gold Highlight** *(Dec 12, Dec 14)*: Matched native S1 & S2 star-count logic (fixing 108-star S2 saves showing `105/108`) and highlighted `★ 108/108` in gold (`#FFD700`).
- **Live Circular Corner Minimap** *(Dec 13–15)*: Revives the unused native circular corner minimap (`Set01` inside `UI_Com_MiniMap`) during town and dungeon exploration for both games while leaving the vanilla WholeMap untouched (toggleable live in Settings).
- **Classic PS1 Default Window Sets** *(Dec 12, Dec 15)*: Non-destructively restores each game's original PS1 default window frame and colors without mutating save files, with live toggling from the Settings menu.
- **Battle-Scoped `DisableUITips` & In-Game Manual Support** *(Nov 20, Dec 13–15)*: Hides the `UITips` overlay strictly during active S1 & S2 battles (toggleable live in Settings), while automatically keeping `UITips` visible (and raised above `UIManual`) whenever you open the in-game Manual and re-hiding it on close.
- **Manual Controls Page Matches Chosen Button Prompts (`GlobalControllerPromptPatch`)** *(Dec 14)*: Automatically swaps the in-game Manual's Controls page (`UIManual.GetPageImagePath`, page index 1) to the bundled console platform layout (`ps`, `ps5`, `xbox`, or `nsw`) matching your selected **Button Prompts** preset.
- **`ScaledDownMenu` Manual & S1 Party Change Scaling (`MenuScalePatch`)** *(Dec 14, Dec 16)*: Automatically counter-scales the in-game Manual (`UIManual`) back to full-screen when opened from the scaled-down in-game Settings menu (leaving the Title Screen untouched), and scales Suikoden I's Party Change (Add/Remove) `Q_window_c` list windows (`0.8x` via `S1_PartyChange_ScaleRoot`) without breaking window frame math.

#### Suikoden I Quality of Life, Story & Gallery Expansion
- **Suikoden I Native Title Screen New Game+ (`EnableNewGamePlus`)** *(Dec 15, unified Dec 18)*: Detects cleared Suikoden I saves (`_clrsave_GSD1` / `ending_save`), injects a localized **`NEW GAME+`** option above `NEW GAME`, opens `UISaveLoad1` as a save-slot picker, and carries over **Potch**, **Rock's Storage**, and **Character progression** (`player_base[0..77]`: levels, EXP, HP/MP, stats, weapon levels/runes, equipped/held gear — stripping the story-granted Soul Eater Rune `#1` so Gregminster's inheritance scene plays cleanly).
- **Suikoden I Gallery Event Viewer Expansion (`S1EventViewerPatch` — 8 Added Scenes)** *(Dec 16–18)*: Expands the Suikoden I Event Viewer (`UIGallery01`) in chronological order with **8 additional story scenes** (slots `#4`–`#11`: *Mathiu Joins the Liberation Army*, *Gremio's Sacrifice at Soniere Prison*, *Tir's Final Duel with His Father*, *Ted's Sacrifice at Seek Valley*, *Futch's Journey to the Floating Garden*, *Sanchez's Betrayal at Shasarazade*, *Gremio's Revival (108 Stars)*, and *Joshua Helping Leknaat at the Final Battle*), with both DDS and PNG custom thumbnail support and JSON snapshot overrides.
- **Gregminster Banishment Cutscene Visual Enhancement (`S1VaadBanishEffectPatch`)** *(Dec 16–18)*: Enhances the pre-finale Gregminster cutscene (`vaad`, in both normal gameplay and the Event Viewer, toggleable via `EnableS1AdditionalEventEffects`) with pulsing Gate Rune & Dragon Rune auras, floating True Rune emblems, light-dissolve effects on Windy's summoned monsters, and fixed submap transitions between `VAAD_MAP_MONSTERS` and `VAAD_MAP_CASTERS`.
- **Suikoden I "Night Before the Final Battle" Continuous Montage BGM (`S1NightMontageBgmPatch`)** *(Dec 18)*: Keeps the emotional pre-finale montage BGM playing continuously across all 9 character vignettes (Humphrey/Mathiu through Viktor) instead of fading out and restarting on every sub-scene transition — works in both normal gameplay and the Event Viewer (controlled under `EnableS1AdditionalEventEffects`).
- **Suikoden I Apple Party Switching (`EnableS1ApplePartySwitch`)** *(Dec 16)*: Allows Apple in Toran Castle HQ to open the native party-switching menu immediately after her normal dialogue finishes (in addition to Mathiu and Sanchez), safely guarded so story cutscenes and Seika recruitment are never disrupted.

#### Battle, Runes & Character Rebalancing (S1 & S2)
- **Character Stat Growth Rebalancing (S2)** *(Dec 11)*:
  - **Female Combatant Growth Boost**: Adjusts growth curves across all 23 female combatants (bringing Nanami's POW/HP on par with Riou, +1 HP tier, minimum DEF tier 4) with safe save self-correction on load.
  - **Low-Tier Character Stat Growth Rebalance**: Improves curves for Suikoden II's 10 weakest fighters (Chuchara, Tuta, all 5 Flying Squirrels, Hai Yo, Hoi, Gabocha), fixes Konami's vanilla Lv 80+ growth-type-14 index bug, and self-corrects existing saves.
- **Rune Enhancements & Unlocks**:
  - **Bright Shield Rune Enhancement (S2)** *(Nov 27, updated Dec 10 & Dec 13)*: Promotes Riou's Bright Shield affinity to **Rank A** (`+40%` damage/healing), Great Blessing applies Clay Guardian (1.5x DEF), Shining Light scales with `2x` recruit count, and Battle Oath adds an independent 50% Awakened roll that coexists cleanly with Anger (`SC_AWAKE` + `SC_ANGRY`).
  - **Medicine Rune + Dragon Incense Synergy (S2)** *(Dec 14)*: Allows the Medicine Rune (e.g. Tuta) to auto-trigger equipped **Dragon Incense** (party-wide, unlimited, never consumed), prioritizing `Dragon Incense > Mega Medicine > Medicine`.
  - **Hero True Rune Spell Unlock (S1 & S2)** *(Dec 10)*: Optional toggle (off by default) unlocking all 4 spell slots on Tir's Soul Eater and Riou's Bright Shield Rune in memory without modifying save flags.
  - **Reusable & Self-Unbalance Command Runes (S2)** *(Nov 20, fixed Dec 13 & Dec 15)*: Reusable Trick, Groundhog, Spider Slay, and always-available Angry Dragon, plus language-independent self-unbalance removal (upgraded to exact `embl_data` IDs, and fixed Oulan's bogus `0x20` status bit that displayed a phantom `[3]` icon by switching to `battle_h.MS_GEKIDO_FLG`).
- **Combat QoL & Visuals (S1 & S2)** *(Nov 20)*: Battle Enemy HP & Level display (with native `25f` font sizing), configurable Battle Camera Zoom, Memory Auto-Battle (S2), Smart After-Battle Auto-Healing (S2), expanded Medium-range character overrides (Freed Y, Chuchara, etc., with overlapping ID fixes), and a fix for the S2 battle soft-reset `NullReferenceException`.

#### Suikoden II Story, Castle HQ & Minigames
- **Save General Kiba & L'Renouille War Unit** *(Nov 27–29)*: With 108 Stars recruited, prevents Kiba's scripted death, restores him to Dunan Castle HQ with localized post-Rockaxe & epilogue dialogue (all 9 languages), updates his epilogue card, and deploys him as a standalone general in War Battle 16.
- **Squirrel Squad Ending Cards** *(Dec 2)*: Adds full epilogue ending cards for recruited bonus squirrels (Makumaku, Mikumiku, Mekumeku, Mokumoku) right after Mukumuku across all 9 languages.
- **Independent Castle Bathhouse Upgrade** *(Dec 14)*: Computes Castle Bathhouse remodel tiers (`32` / `63` / `101`, preserving the 21-visit 5th secret bath) independently of Castle HQ level by counting all recruits including non-Stars (`1..125`).
- **Rope Climbing Minigame Enhancements** *(Dec 12)*: **Hold `R1` to Always Roll 6** (player turns only) and **1st Place Winner Takes All** (awards 1st, 2nd, and 3rd prizes in sequence).
- **Hai Yo's Kitchen & Cook-Off Suite** *(Nov 20–29)*: Live Cook-Off Scoring Assistant (`/20` rating + optimal recipes across all 240 dishes × 12 tastes matching native `rb_dat.hyoka_table` / `rb_dat.favorite`, `!` indicators for all 18 special gamble dishes, and native `0.5x` off-course penalty), Infinite 12-Chef Loop, **Menu Board** cooldown mode ("Today's Special"), **All Seasonings in Memory**, and Tetsu Bathhouse flag fix + self-healing.
- **Kyaro Town Developer Debug Runes Joke Patch (`EnableKyaroDebugRunes`, off by default)** *(Dec 14)*: Opt-in joke patch transferred from `PKDev` restoring Kyaro Town (`va12`)'s unused `Overlay_A12_Debug` granting Bright Shield & Black Sword orbs.

#### New Game+ & Post-Game Replay Suite (S2)
- **Suikoden II New Game+** *(Nov 29, updated Dec 1 & Dec 13)*: Native **`NEW GAME+`** Title Screen option carrying over Potch, Warehouse items, Character builds/stats/equipment/runes (stripping story-granted Bright Shield & Black Sword), Cooking Recipes, and **Suggestion Box letter progression (`meyasu_data`)** across all 9 languages, while suppressing the DLC offer (`SystemDLC.IsDLC()`) and giveaway (`UISaveLoad2.AddDLC()`) during NG+ startup.
- **Post-Game & Quest Replay** *(Nov 20, fixed Nov 27)*: Clive Quest Replay, configurable L'Renouille Final Boss Gauntlet Replay, Post-Final-Boss Epilogue Leona Tavern & Castle Minigames (scoped strictly to post-Beast Rune saves), Repeatable Guardian Deity Statue Rewards, and War Battle Formation Menu sync.

#### Localization, Custom Objects, Portraits, Display & Performance (S1 & S2)
- **Community Custom Language Packs & One-Shot Text Dumper (`CustomLanguagePackPatch` & `LanguageTextDumpPatch`)** *(Dec 18)*: Added a zero-overhead community translation pack loader (`PKCore/Languages/{packFolder}/` with `manifest.json`, `text_gsd1/gsd2/add.json`, optional `settings_ui.json`, and custom `.ttf`/`.otf` fallback/replacement fonts for scripts like Thai, Vietnamese, or Cyrillic), plus a one-shot `DumpAllLanguageTexts` Addressables text dumper and `custom_language_packs_guide.md`.
- **Suikoden I & II Visual Custom Object Insertion + Day/Night & Submap Support** *(Dec 16–17)*: Added visual custom object insertion for **Suikoden I** (`S1CustomObjectTexture.json`), split per-game JSON configs (`S1` / `S2` with backwards-compatible fallback), added `NightTexture` and `TimeOfDay` (`Day`/`Morning`, `Night`, `Any`) live day/night transitions, submap-specific injection, duplicate-injection guards on cached reloads, and a full `custom_objects_guide.md`.
- **Multi-Language Custom NPC Portrait System (All 8 Languages)** *(Dec 14)*: Language-agnostic text ID normalization, embedded 8-language `PortraitNameAliases.json` (generated via `suikotool aliases`), centralized `S1SpeakerNames.json` / `S2SpeakerNames.json`, decoupled `@` / `#<id>@` speaker & portrait syntax, S1 expression variants, and path-keyed `Dictionary<string, Sprite>` caching.
- **World-Only Render Scaling with Native UI (`ResolutionScale`)** *(Dec 13)*: Renders active 3D/world cameras to a scaled offscreen `RenderTexture` (`0.5`–`2.0`) while keeping all UI, menus, and portraits at 100% native resolution, with `WorldToScreenPoint` alignment for floating battle UI.
- **Borderless Window & Cursor** *(Nov 20, fixed Dec 13)*: True Win32 Borderless Fullscreen with `WS_POPUP` / `rcMonitor` taskbar auto-hide fix (keeping smaller custom windows floating) and live mouse cursor toggle.

#### Architecture, Consolidation & Bug Fixes
- **Event-Driven Patch Modernization & Zero-Reflection** *(Dec 13)*: Eliminated 10 per-frame `Update()` / `GameObject.Find` polling loops in favor of native Harmony hooks (fixing a `UIGallery02` sprite leak), de-reflected `WarAbilityPatch` & `S2CustomObjectInsertionPatch` (plus improved custom object transform handling), hooked `TextMasterData.CurrentLanguage` directly, and upgraded `EnableDebugMenu2` to native `Dbg.isDispMenu` / `DebugMenuRoot`.
- **Diagnostics Configuration Consolidation & Cleanup** *(Dec 18)*: Streamlined `[zz - Diagnostics]` from 11 entries down to 4 non-overlapping toggles (`DetailedLogs`, `LogReplaceableTextures`, `LogTextIDs`, `DumpAllLanguageTexts`), removed orphaned/superseded entries and legacy `cimgui` artifacts, and updated `configuration_guide.md`.
- **Plugin Consolidation & Migrations** *(Nov 20, Dec 14)*: Folded `PKBattlePatch`, `PKButtonPrompts`, and `PKReplayPlus` back into `PKCore` for a single-DLL install (with legacy DLL detection), and transferred **Rockaxe Castle Dungeon Escape Talisman (`vi06`)** out of `PKCore` into standalone `PKOpenPaths`.

---

### Companion Suikoden Mods (Post-Release & Unpublished Updates)
- **PKRecruitmentPatch *(Dec 15 follow-up)***: Fixed Lebrante's shop talk upper bound *(all `v2026.12.13` / v5 overhaul changes already published on `recent-updates.html`)*.
- **SquidFam — Kraken Patch *(Dec 17–18 follow-ups)***:
  - **Kraken Family Ending Cards (`KrakenEndingCardsPatch`)**: Injects localized 8-language ending epilogue cards in section 5 (`end_dat5`) for recruited Abizboah, Rulodia (with Star badge when `RulodiaAsStar` is active), and Chuchara — fixed an off-by-one slot offset so it coexists cleanly with `PKCore`'s Squirrel Squad ending cards without duplicating Makumaku.
  - **End-of-Credits Crash Fix (`SyukuseiChk`) & Beast Star Self-Healing**: Removed the unstable `G2_SYS.SyukuseiChk` leaf-function detour that crashed at the end of the credits roll, moved beast-star adjustments into `CountJoinMembers_Postfix`, and added automatic `l_mon_no` reconciliation on every map load.
  - *(All core `v1.3.0` recruitment, fanfare, and 8-language dialogue changes already published on `recent-updates.html`.)*
- **PKS2BathNPCPatch *(Dec 17 follow-up)***: Ensures hooks are always installed cleanly so live toggling works from `PKCore`'s in-game Settings menu, and added a full reverse-engineering white paper on Suikoden II's cut bathhouse NPCs *(all `v1.0.5` HP guard, sprite audit, and vignette changes already published on `recent-updates.html`)*.
- **PKRuneSagePlus (`v1.1.0`)** *(Nov 12)*: Migrated Remote Castle Rune Master access for Suikoden I (`Right Stick Down` / `F7`) from PKCore and added all 5 socketable Elemental Weapon Pieces to Jeane's Level 1 shop.
- **PKDev (`v1.2.0+`)** *(Nov 6 – Dec 13)*: Standalone Dear ImGui developer telemetry HUD, migrated S1/S2 Real-Time Event Flag Logger from PKCore, **Crash & Anomaly Diagnostic Engine** with markdown incident reports, and *(Dec 13)* a new **Custom Objects** tab with live object positioning/texture resolution plus S1 & S2 input-polling blocking while the overlay is active.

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

### Suikoden IV PC Static Recompilation (`SLUS_209.79`) *(Nov 24, 2026 — Experimental)*

- **PS2Recomp Native PC Port Prototype**: Static PlayStation 2 recompilation of *Suikoden IV (USA)* built on `PS2Recomp` (`ps2xRuntime` + `ps2xIOP`), compiling ~48,730 generated C++ functions into a native Windows executable (`Suikoden4.exe`) with `raylib` + `rlImGui` debug UI.
- **Current Milestone**:
  - Boots `SLUS_209.79` cleanly at `0x00280008`, applies game overrides, and binds all **53/53** EE kernel syscalls.
  - Loads all **10** IOP IRX modules (`SIO2MAN`, `MCMAN`, `MCSERV`, `PADMAN`, `LIBSD`, `SDRDRV`, `CDVDSTM`, `SDSTR3`, `LIBSMF2`, `SD_CALL`), executes initial GS/GIF packets, and reaches the VSync main polling loop.
  - Built a companion SQLite Hyper Indexer (`s4.bat`) for sub-5ms symbol, disassembly, cross-reference, and MMIO lookups across the ELF and generated C++ codebase.

---

### TR123 OpenGL-to-D3D11 Translator (`TR123translate`) *(Dec 2–3, 2026 — Experimental)*

- **Custom `opengl32.dll` Wrapper for *Tomb Raider I–III Remastered***: Translates the game's OpenGL 3.2 Core calls and 695 embedded GLSL 150 shaders into **native Direct3D 11 + HLSL** (with persistent on-disk `tr123_shader_cache`) so ReShade and D3D11 overlays work natively without OpenGL.
- **Built-In GPU Resolution Scaler (`tr123_d3d11.ini`)**: Configurable internal render scale (default `75%`) or custom width/height, 4 GPU upscale filters (**Bilinear**, **Nearest**, **Bicubic**, and **AMD CAS** with adjustable sharpness), native desktop SwapChain presentation, Borderless Fullscreen override, and VSync control.

---

### MyProjectDock *(Nov 29, 2026 — WIP)*

- **Native Windows Desktop Dock**: Lightweight RocketDock-inspired launcher built in **C# & WPF (.NET 10)** (~35–50 MB RAM, DirectX hardware accelerated) featuring 60 FPS parabolic icon magnification, dynamic auto-expansion, Windows taskbar collision avoidance, mouse-responsive pop-to-top, multi-monitor & free-floating placement, drag-and-drop shortcut creation, and integrated Clock/Calendar + Open-Meteo Live Weather widgets.

---

## 4. Other Suikoden Mods, Tooling & Site Updates

### Standalone Suikoden I & II Mods *(Nov 1–3, 2026)*
- **`PKMatildaGlitchRestoration` (`v2.0.0`)** *(Nov 1)*: Rebuilt from a standalone `.bundle` asset overwrite into a pure in-memory BepInEx 6 (IL2CPP) Harmony patch with live HD wooden gate texture synchronization (`Push` / `Open` / `False` modes).
- **`PKOpenPaths` *(Dec 16 follow-up)***: Added Rockaxe Castle Dungeon Escape Talisman coverage for `vi08` *(core `v1.1.0` changes already published on `recent-updates.html`)*.
- **`PKTenzanPassPatch` (`v1.0.1`)** *(Nov 3)*: Cleaned up verbose encounter logging and added strict config guards.

### Modding Tooling & Vortex Extension
- **`suikotool.exe` — Unified Native Rust Modding CLI** *(Nov 30)*: Replaced all legacy Python reverse-engineering scripts with a single fast native Rust CLI (`sym`, `disasm`, `scan`, `mobo`, `meta`, `save`, `index`) backed by SQLite `symbols.db` (<5ms symbol/IL2CPP lookups) and parallel memory-mapped scanning of `GameAssembly.dll`.
- **Suikoden I & II HD Remaster Vortex Extension (`v1.0.2`)** *(Nov 26)*: Updated the Nexus Mods Vortex game support extension for *Suikoden I and II HD Remaster*.

### Den of Fao (`denoffao.me`) Website Updates *(Nov 28 – Dec 16, 2026)*
- Added dedicated project pages for **ECR Enhanced**, **KupoRecords**, and the **Suikoden I & II Save Editors** (`Bright Shield` & `Soul Eater`), overhauled the responsive navigation menu & JRPG Command Window button system, updated `recent-updates.html` with custom banners, fixed PJAX search modal closing & Service Worker offline fallback, and hardened `dentool`.
