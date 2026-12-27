// Auto-generated reconstructed blog dataset from Google Takeout (LIVE posts only)
window.BLOG_POSTS = [
  {
    "id": "tag:denoffao.me,2026:post-suikoden-2-slot-84-bak2-erratum",
    "slug": "2026-suikoden-2-slot-84-bak2-erratum",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Erratum: Suikoden II Character Slot 84 (g2_name_h.BAK2)",
    "published": "2026-12-27T03:30:00.000Z",
    "updated": "2026-12-27T03:30:00.000Z",
    "year": 2026,
    "dateFormatted": "Dec 27, 2026",
    "categories": [
      "Suikoden 2",
      "Reverse Engineering",
      "Project Kyaro",
      "HD Remaster",
      "Tech Notes"
    ],
    "excerpt": "A quick correction on Suikoden II's empty character slot 84: earlier notes labeled it Bonaparte, but nothing in the game files actually connects the two. It looks more like a blank divider sitting between playable fighters and non-combatant castle staff.",
    "thumbnail": "assets/blog/suikoden-2-slot-84-bak2-cover.jpg",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n  <div class=\"hero-banner-container\" style=\"margin: 0 auto 1.5rem;\" onclick=\"openLightbox('assets/blog/suikoden-2-slot-84-bak2-cover.jpg', 'Millie and Bonaparte — Suikoden II Slot 84 (g2_name_h.BAK2) Erratum')\">\n    <img src=\"assets/blog/suikoden-2-slot-84-bak2-cover.jpg\" alt=\"Millie and Bonaparte — Suikoden II Character Slot 84 Erratum\" class=\"hero-banner-img\" width=\"1024\" height=\"683\" decoding=\"async\">\n  </div>\n  <div style=\"background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(251, 191, 36, 0.35); border-left: 4px solid #fbbf24; border-radius: 8px; padding: 1.25rem 1.5rem; margin: 0 0 1.5rem;\">\n    <h2 style=\"color: #fbbf24; font-size: 1.25rem; margin: 0 0 0.65rem 0;\">Quick Correction: Is Character Slot 84 Really Bonaparte?</h2>\n    <p style=\"color: var(--text-off-white); line-height: 1.65; font-size: 0.96rem; margin: 0;\">\n      In earlier research notes, we labeled <em>Suikoden II</em>'s empty character slot <strong>84</strong> as <strong>Bonaparte</strong> (Millie's giant pet). After double-checking the actual <strong>HD Remaster</strong> files, it turns out that label came from a misreading of an outside community spreadsheet (<code>gamedata.json</code>) &mdash; not from anything inside the game itself.\n    </p>\n  </div>\n\n  <section style=\"margin-bottom: 1.75rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.85rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.3rem; margin: 0;\">What the Game Files Actually Show</h2>\n      <span class=\"tag tag-cyan\">Verified Internal Data</span>\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 0.85rem;\">\n      When you look directly at how the game organizes its roster, slot 84 is completely empty and unconnected to Bonaparte:\n    </p>\n    <ul style=\"color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem; padding-left: 1.25rem; margin: 0 0 1rem; list-style: disc;\">\n      <li><strong>It sits right at the roster dividing line:</strong> In the character list (<code>g2_name_h.cs</code>), slot <code>84</code> is simply named <code>BAK2</code>. It sits right between <strong>Millie without Bonaparte</strong> (slot <code>83</code>, the very last playable fighter) and <strong>Apple</strong> (slot <code>85</code>, the first non-combatant castle staff member).</li>\n      <li><strong>Its name is blanked out:</strong> The matching name entry (text ID <code>85</code>) is just a placeholder square (<code>■</code>) in Japanese and completely blank in English.</li>\n      <li><strong>It has no save or combat data:</strong> In save files, slot <code>84</code> is filled with zeros, with no weapon, stats, or battle-party entry attached to it.</li>\n      <li><strong>Bonaparte's real name lives elsewhere:</strong> The name <em>Bonaparte</em> (<code>ボナパルト</code>) is stored separately at text ID <code>916</code>, and nothing in the game's code or scripts points it back to slot <code>84</code>.</li>\n    </ul>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 1rem;\">\n    <h2 style=\"color: var(--text-pure-white); font-size: 1.3rem; margin: 0 0 0.75rem;\">What Slot 84 Likely Is</h2>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 0.85rem;\">\n      Unless we ever find proof inside the game that <code>BAK2</code> was a nickname for Bonaparte, it's safest to treat slot <code>84</code> for what it appears to be: a leftover blank divider separating the <strong>83 playable fighters</strong> from the <strong>non-combatant castle residents</strong> who follow them.\n    </p>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0;\">\n      This erratum is also a correction to earlier notes published on the wiki and a few of our own pages. Because every character in the game's internal list is tagged with short initials (like <code>BAK2</code>), it's easy to see how static analysis and community tables mistook the unlinked code name for Bonaparte.\n    </p>\n  </section>\n</div>",
    "wordCount": 240,
    "readingTime": "2 min read"
  },
  {
    "id": "tag:denoffao.me,2026:post-suikoden-2-cut-bathhouse-npcs-whitepaper",
    "slug": "2026-suikoden-2-cut-bathhouse-npcs-reverse-engineering",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Soaking With the 108 Stars: Reverse-Engineering Suikoden II's Cut Bathhouse NPCs",
    "published": "2026-12-15T00:30:00.000Z",
    "updated": "2026-12-15T00:30:00.000Z",
    "year": 2026,
    "dateFormatted": "Dec 15, 2026",
    "categories": [
      "Suikoden 2",
      "Reverse Engineering",
      "Project Kyaro",
      "HD Remaster",
      "Tech Notes"
    ],
    "excerpt": "Konami drew full bathhouse soaking sprites for dozens of non-combatant castle residents in Suikoden II—then cut the feature before release. Here is what we uncovered while restoring them in PKS2BathNPCPatch: a needless crash, an 83-character limit, quirky gender rules, a hidden 8-bather tub, and 9 unfinished sprites left on the cutting room floor.",
    "thumbnail": "assets/mods/npc-bath-patch-banner.jpg",
    "imageCount": 31,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n  <div class=\"hero-banner-container\" style=\"margin: 0 auto 1.5rem;\" onclick=\"openLightbox('assets/mods/npc-bath-patch-banner.jpg', 'PKS2BathNPCPatch — Restoring Suikoden II\\'s Cut Bathhouse NPCs')\">\n    <img src=\"assets/mods/npc-bath-patch-banner.jpg\" alt=\"PKS2BathNPCPatch — Restoring Suikoden II's Cut Bathhouse NPCs\" class=\"hero-banner-img\" width=\"1024\" height=\"576\" decoding=\"async\">\n  </div>\n  <p class=\"lead-paragraph\" style=\"font-size: 1.08rem; line-height: 1.7; color: var(--text-off-white); margin-bottom: 1.5rem;\">\n    In vanilla <strong>Suikoden II</strong>, recruiting Tetsu unlocks the Dunan Castle Bathhouse &mdash; but only your active combat party (up to 6 characters) is allowed inside. Yet if you look inside the game's bathhouse sprite sheets (<code>hp_furo_00</code> through <code>hp_furo_37</code>), you'll find a 28-year-old secret preserved in both the 1998 PlayStation release and the <strong>HD Remaster</strong>: Konami's artists drew soaking sprites for dozens of non-combatant castle residents &mdash; Shu, Apple, Leona, Barbara, Jeane, Richmond, Dr. Huan, Teresa, Pilika, and more. While building <strong>PKS2BathNPCPatch</strong>, we dug into <code>GameAssembly.dll</code> to find out why forcing them into the tub always crashed the game, and what it took to bring them back cleanly.\n  </p>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.4rem; margin: 0;\">1. The Crash That Never Needed to Happen</h2>\n      <span class=\"tag tag-cyan\">CreateFuroChara</span>\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1rem;\">\n      When you try to bring non-combatants into the bathhouse through a mod or patch, the game freezes the moment the scene loads. Looking inside <code>CreateFuroChara</code> revealed why: before loading a bather's sprite, the game asks <code>G2_SYS.G2_gra_dat</code> for that character's field and battle animation data. Because castle staff like Shu or Apple never fight in battles, those fields are empty &mdash; and the bathhouse crashes immediately with a null-reference error.\n    </p>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0;\">\n      The funny part? <strong>The bathhouse never actually uses either of those animation pointers.</strong> Right after checking them, it simply calculates which bathhouse sprite sheet to load from the character's ID and hands off straight to <code>CreateFuroAnime</code>. Returning a harmless placeholder struct from a Harmony hook on <code>G2_SYS.G2_gra_dat</code> eliminates the crash completely.\n    </p>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.4rem; margin: 0;\">2. Hitting the 83-Character Equipment Wall</h2>\n      <span class=\"tag tag-emerald\">Bounds Guard</span>\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0;\">\n      Right after loading the bathers, the game checks whether anyone has bath items like towels or soaps equipped (<code>CheckfuroItemEquip</code> &rarr; <code>G2_SYS.G2_varia_dat</code>). In <em>Suikoden II</em>, that equipment table only holds the <strong>83 playable combat characters</strong> (IDs <code>0..82</code>). The moment it tries to check Apple (<code>85</code>) or Shu (<code>89</code>), it reads past the end of the table and crashes. Guarding those equipment lookups so non-combatants (<code>ID &gt;= 83</code>) are safely skipped clears the second wall.\n    </p>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.4rem; margin: 0;\">3. Who Goes in Which Tub? Gender Quirks &amp; Vanilla Bugs</h2>\n      <span class=\"tag tag-amber\">Engine Quirks</span>\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1rem;\">\n      Unlike <em>Suikoden I</em>, <em>Suikoden II</em> doesn't store a simple gender flag on each character. Instead, the bathhouse's <code>GetSeibetu</code> function figures out who belongs in the <strong>Men's Tub</strong> (right) or <strong>Women's Tub</strong> (left) by checking a mix of hardcoded character IDs and what kind of armor they can equip:\n    </p>\n    <ul style=\"color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem; padding-left: 1.25rem; margin: 0 0 1.25rem; list-style: disc;\">\n      <li><strong>Simone &amp; Vincent's Special Rule:</strong> The bathhouse actually checks whether any women are soaking. If the Women's Tub is empty, Simone and Vincent soak on the Women's side; if women are present, they move back to the Men's side.</li>\n      <li><strong>Unique Bathers:</strong> <strong>Gadget</strong> is hardcoded as Male and sits upright in his own wooden wash bucket inside the men's tub. <strong>Shiro</strong> lounges on the dry wooden deck above the water. Among the giant monsters, <strong>Rulodia</strong> goes to the Women's Tub while Abizboah, Chuchara, Feather, and Siegfried soak on the Men's side.</li>\n      <li><strong>Bug #1 &mdash; Female Castle Staff in the Men's Tub:</strong> Because non-combatant NPCs can't equip armor, their armor-permission data is zeroed out &mdash; which vanilla <code>GetSeibetu</code> reads as Male, dumping Apple, Leona, Barbara, Jeane, Teresa, and Pilika straight into Riou's tub.</li>\n      <li><strong>Bug #2 &mdash; Misflagged Men:</strong> On the flip side, vanilla data accidentally flagged male characters like <strong>General Kiba</strong> and <strong>Alex</strong> as female.</li>\n    </ul>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0;\">\n      Hooking <code>GetSeibetu</code> with verified character assignments fixes both bugs while keeping Simone and Vincent's original behavior intact.\n    </p>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.4rem; margin: 0;\">4. The Hidden 8-Bather Tub</h2>\n      <span class=\"tag tag-emerald\">Capacity Unlocked</span>\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1rem;\">\n      Checking the bathhouse's internal workspace (<code>FURO_WORK</code>) turned up a pleasant surprise: every internal bather array is actually built for <strong>8 characters</strong>, matching your full 8-slot party (6 battle slots plus 2 convoy slots).\n    </p>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0;\">\n      The only reason the vanilla game stops at 6 bathers is that it asks <code>G2_SYS.G2_pamem_num(0)</code> for your party size, which only counts the 6 combat slots. Expanding that count while inside the bathhouse unlocks the engine's built-in <strong>8-bather capacity</strong> &mdash; letting 2 castle residents join even a full 6-person party &mdash; and <code>FuroEnd</code> restores your party cleanly on exit without touching your save data.\n    </p>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.4rem; margin: 0;\">5. Sprite Forensics: Where Konami Stopped Drawing</h2>\n      <span class=\"tag tag-cyan\">Atlas Audit</span>\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1.25rem;\">\n      Going sheet by sheet through <code>hp_furo_16</code> to <code>hp_furo_24</code> gave us a snapshot of late-1998 development &mdash; right down to the exact sprite sheet where Konami hit its shipping deadline:\n    </p>\n    <div class=\"feature-columns-grid\" style=\"margin: 0 0 1.25rem;\">\n      <div class=\"feature-category-card\">\n        <div class=\"feature-category-title\">\n          <span style=\"color: #34d399;\">31 Finished Castle Visitors</span>\n        </div>\n        <ul class=\"feature-item-list\">\n          <li><strong>Women's Tub (12):</strong> Apple, Leona, Hilda, Emilia, Barbara, Teresa, Yuzu, Taki, Raura, Annallee, Jeane, and <strong>Pilika</strong> <em>(her idle head is finished, though her blink frames were never completed)</em>.</li>\n          <li><strong>Men's Tub (19):</strong> Templeton, Kiba, Fitcher, Shu, Tetsu, Dr. Huan, Jess, Alex, Tenkou, Richmond, Adlai, Gordon, Connell, Lebrante, Tessai, Pico, Alberto, Ridley, and Klaus.</li>\n        </ul>\n      </div>\n      <div class=\"feature-category-card\">\n        <div class=\"feature-category-title\">\n          <span style=\"color: #fbbf24;\">9 Left on the Cutting Room Floor</span>\n        </div>\n        <ul class=\"feature-item-list\">\n          <li><strong>Marlowe, Gilbert, Boris:</strong> Unpainted violet/red silhouette blocks on Sheet 24.</li>\n          <li><strong>Gremio:</strong> A reused town-NPC head fragment with pink scribbles.</li>\n          <li><strong>Tony:</strong> Duplicates Taki's head sprite.</li>\n          <li><strong>Yam Koo, Hans, Jude, Maximillian:</strong> Missing idle head frames (blank or cut off).</li>\n        </ul>\n      </div>\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1.25rem;\">\n      To keep the story consistent, <strong>Pilika</strong> is also story-gated using the game's progression flags so she stops visiting the bathhouse once she leaves for Highland during the Muse Peace Conference.\n    </p>\n    <div style=\"background: rgba(56, 189, 248, 0.08); border: 1px solid rgba(56, 189, 248, 0.3); border-left: 4px solid #38bdf8; border-radius: 8px; padding: 1rem 1.25rem; margin: 0 0 1.25rem;\">\n      <p style=\"color: var(--text-off-white); line-height: 1.6; font-size: 0.94rem; margin: 0;\">\n        <strong>Bonus Cut Detail &mdash; Unused Side-Profile Sprites:</strong> Looking closely at the extracted bathhouse sprite sheets below, you'll also notice that Konami drew <strong>side-profile soaking sprites</strong> for the characters &mdash; angles that were never actually used in the finished game.\n      </p>\n    </div>\n    <p style=\"color: var(--text-muted); font-size: 0.88rem; margin: 0 0 0.75rem;\">\n      Click any extracted bathhouse sprite sheet below to inspect it at full size:\n    </p>\n    <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: 0.65rem; margin: 0;\">\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_00.png', 'hp_furo_00_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_00.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_00\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_00</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_01.png', 'hp_furo_01_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_01.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_01\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_01</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_02.png', 'hp_furo_02_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_02.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_02\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_02</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_03.png', 'hp_furo_03_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_03.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_03\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_03</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_04.png', 'hp_furo_04_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_04.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_04\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_04</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_05.png', 'hp_furo_05_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_05.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_05\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_05</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_06.png', 'hp_furo_06_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_06.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_06\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_06</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_07.png', 'hp_furo_07_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_07.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_07\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_07</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_08.png', 'hp_furo_08_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_08.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_08\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_08</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_09.png', 'hp_furo_09_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_09.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_09\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_09</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_10.png', 'hp_furo_10_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_10.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_10\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_10</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_11.png', 'hp_furo_11_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_11.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_11\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_11</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_12.png', 'hp_furo_12_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_12.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_12\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_12</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_13.png', 'hp_furo_13_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_13.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_13\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_13</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_14.png', 'hp_furo_14_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_14.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_14\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_14</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_15.png', 'hp_furo_15_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_15.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_15\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_15</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_16.png', 'hp_furo_16_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_16.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_16\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_16</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_17.png', 'hp_furo_17_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_17.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_17\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_17</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_18.png', 'hp_furo_18_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_18.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_18\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_18</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_19.png', 'hp_furo_19_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_19.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_19\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_19</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_20.png', 'hp_furo_20_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_20.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_20\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_20</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_21.png', 'hp_furo_21_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_21.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_21\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_21</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_22.png', 'hp_furo_22_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_22.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_22\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_22</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_23.png', 'hp_furo_23_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_23.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_23\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_23</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_24.png', 'hp_furo_24_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_24.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_24\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_24</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_25.png', 'hp_furo_25_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_25.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_25\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_25</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_28.png', 'hp_furo_28_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_28.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_28\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_28</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_33.png', 'hp_furo_33_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_33.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_33\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_33</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_34.png', 'hp_furo_34_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_34.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_34\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_34</figcaption></figure>\n      <figure style=\"margin: 0; background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 0.45rem; text-align: center; cursor: pointer;\" onclick=\"openLightbox('assets/blog/bath-atlases/hp_furo_35.png', 'hp_furo_35_atlas')\"><img src=\"assets/blog/bath-atlases/hp_furo_35.png\" alt=\"Suikoden II bathhouse sprite sheet hp_furo_35\" loading=\"lazy\" decoding=\"async\" style=\"width: 100%; height: 84px; object-fit: contain; image-rendering: pixelated; display: block;\"><figcaption style=\"font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;\">hp_furo_35</figcaption></figure>\n    </div>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2rem;\">\n    <div style=\"background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(251, 191, 36, 0.35); border-left: 4px solid #fbbf24; border-radius: 8px; padding: 1.25rem 1.5rem;\">\n      <h3 style=\"color: #fbbf24; font-size: 1.15rem; margin: 0 0 0.65rem 0;\">Protecting the Classic Bathhouse Cutscenes</h3>\n      <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.94rem; margin: 0 0 0.75rem 0;\">\n        <em>Suikoden II</em>'s special bathhouse vignettes &mdash; Flik and Viktor in the Marble or Cypress Bath, Nina spying on Flik in the Rock Bath, and the Heavyweight Muscle Men trio (L.C. Chan, Bolgan, and Gantetsu) in the Wood Bath &mdash; don't play when you enter. They trigger when you choose <strong>Leave Bath</strong>, and they check for exact party sizes:\n      </p>\n      <pre style=\"background: rgba(10, 16, 28, 0.88); border: 1px solid rgba(251, 191, 36, 0.25); border-radius: 6px; padding: 0.85rem 1rem; overflow-x: auto; font-size: 0.85rem; line-height: 1.55; color: #fef08a; margin: 0 0 0.75rem 0;\"><code>// CheckCharaEvent00 / 04 (Riou + Flik + Viktor):\nRequires party size == 3\n\n// CheckCharaEvent01 / 03 (Nina/Flik/Viktor or L.C. Chan/Bolgan/Gantetsu):\nRequires party size == 4</code></pre>\n      <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.94rem; margin: 0;\">\n        If a mod adds extra castle visitors and bumps the party count to 6 or 8, those checks fail silently and the cutscenes never trigger. <code>PKS2BathNPCPatch</code> detects those exact vignette parties, steps aside for that visit, and lets every classic scene play out untouched.\n      </p>\n    </div>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 1rem;\">\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1.25rem;\">\n      All of these fixes &mdash; the crash bypass, equipment guards, proper tub routing, 8-bather expansion, story-gated Pilika, and cutscene protection &mdash; are live in <strong>P.K. - Bath NPC Patch (<code>PKS2BathNPCPatch</code>)</strong>. Now Riou can finally share a marble tub with Shu, Jeane, and a robot sitting in a wash bucket.\n    </p>\n    <div class=\"btn-row-center\" style=\"justify-content: flex-start; gap: 0.75rem; flex-wrap: wrap;\">\n      <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/44\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-primary btn-sm\">\n        <span>Download S2 NPC Bath Patch on Nexus Mods &rarr;</span>\n      </a>\n      <a href=\"project-kyaro-pc.html\" class=\"btn btn-secondary btn-sm\">\n        <span>Explore Project Kyaro &rarr;</span>\n      </a>\n    </div>\n  </section>\n</div>",
    "wordCount": 710,
    "readingTime": "4 min read"
  },
  {
    "id": "tag:denoffao.me,2026:post-december-2026-suikoden-and-ecr-enhanced-updates",
    "slug": "2026-december-suikoden-and-ecr-enhanced-updates",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "December 2026 Updates: PKRecruitmentPatch v5, Companion Plugins, Save Editors & ECR Enhanced",
    "published": "2026-12-14T12:00:00.000Z",
    "updated": "2026-12-14T12:00:00.000Z",
    "year": 2026,
    "dateFormatted": "Dec 14, 2026",
    "categories": [
      "Suikoden 2",
      "Suikoden 1",
      "Project Kyaro",
      "Eiyuden Chronicle: Rising",
      "Save Editor",
      "Updates"
    ],
    "excerpt": "Archived December 2026 mod roundup: Early Recruitment Patch (PKRecruitmentPatch) v5 BepInEx overhaul, PKOpenPaths v1.1.0, SquidFam v1.3.0, PKS2BathNPCPatch v1.0.5, Bright Shield v2.1.2 & Soul Eater v0.2.0 save editors, and the new ECR Enhanced suite for Eiyuden Chronicle: Rising.",
    "thumbnail": "assets/mods/recruitment-patch-banner.jpg",
    "imageCount": 7,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n  <section id=\"recruitment-patch-update\" style=\"margin-bottom: 2.25rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.5rem; margin: 0;\">Early Recruitment Patch (PKRecruitmentPatch) &mdash; v5 Overhaul (2026.12.13)</h2>\n      <div style=\"display: flex; gap: 0.4rem; flex-wrap: wrap;\">\n        <span class=\"tag tag-emerald\">v5 Major Overhaul</span>\n        <span class=\"tag tag-cyan\">BepInEx 6 Plugin</span>\n        <span class=\"tag font-mono\">Dec 13, 2026</span>\n      </div>\n    </div>\n    <div class=\"hero-banner-container\" style=\"margin: 0 auto 1.25rem;\" onclick=\"openLightbox('assets/mods/recruitment-patch-banner.jpg', 'Early Recruitment Patch (PKRecruitmentPatch v5 / 2026.12.13)')\">\n      <img src=\"assets/mods/recruitment-patch-banner.jpg\" alt=\"Early Recruitment Patch Banner\" class=\"hero-banner-img\" width=\"1024\" height=\"576\" decoding=\"async\">\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1rem;\">\n      <strong>Version 5 is a ground-up rebuild</strong>&mdash;migrating <em>Early Recruitment Patch</em> from the old asset-bundle replacements (v1&ndash;v4) into a pure in-memory <strong>BepInEx 6 (IL2CPP)</strong> plugin with zero file conflicts alongside <code>PKCore</code>, <code>Suikoden-Fix</code>, <code>SquidFam</code>, and <code>PKOpenPaths</code>. Every recruitment tweak, transplant, bugfix, and threshold is individually toggleable in <code>faospark.pkrecruitmentpatch.cfg</code>.\n    </p>\n    <ul style=\"color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem; padding-left: 1.25rem; margin: 0 0 1.25rem; list-style: disc;\">\n      <li><strong>25+ Early Star Recruitments (21 New in v5):</strong> On top of the v1&ndash;v4 roster (<em>Tessai, Gantetsu, Genshu, Long Chan-Chan, Alberto, Chuchara, Pesmerga, Mazus, Vincent, Killey, Hoi, Max, Annallee, Karen</em>), v5 adds early unlocks for <strong>Viki, McDohl</strong> (no S1 clear save required, full Banner Village quest flow), <strong>Wakaba, Connell, Tony, Jude, Lebrante, Simone, Jeane, Yuzu, Pico, Badeaux, Tomo, Stallion, Shilo</strong>, and more&mdash;while keeping each character's signature item, party, or mini-quest check intact.</li>\n      <li><strong>HQ Facility Transplants &amp; Flying Squirrels at Castle HQ:</strong> Places <strong>Tenkou</strong> (HQ Terrace), <strong>Raura</strong> (HQ Reservoir), <strong>Alberto</strong> (HQ Stage), <strong>Mazus</strong> (HQ Library), and all 4 bonus Flying Squirrels (<strong>Makumaku, Mikumiku, Mekumeku, Mokumoku</strong> in HQ Grounds <code>vk11</code>) directly in Dunan Castle HQ.</li>\n      <li><strong>Cascading Early Unlocks (No Matilda Glitch Required):</strong> Relaxing the Greenhill-side Forest Path guards alongside early Badeaux and accelerated Star counts legitimately unlocks <strong>Humphrey &amp; Futch</strong>, <strong>Feather &amp; Ayda</strong>, and <strong>Bob</strong> (80+ Stars) much earlier in the story.</li>\n      <li><strong>Story-Independent Castle Upgrades &amp; Safeguards:</strong> Expands Castle HQ to Levels 2, 3, and 4 purely at <code>32+</code>, <code>63+</code>, and <code>101+</code> human recruits with a <strong>Pre-Kiba Quarters &amp; Elevator Guard</strong>, <strong>Level 4 Lucia Night-Attack Safeguard</strong>, and Pilika / Matilda night-scene compatibility fixes.</li>\n      <li><strong>Luc's Sealed True Wind Rune, Custom Scenes &amp; Bugfixes:</strong> Upgrades Luc's Right Hand to a permanently sealed Cyclone Rune that awakens into the localized <strong>True Wind Rune</strong> (all 8 languages + custom battle casting crest); adds a 7-language <strong>Pesmerga vs. Yuber</strong> Greenhill confrontation; restores missing Star of Destiny fanfare &amp; join banners for <strong>Gabotcha</strong> and <strong>Emilia</strong>; and unlocks <strong>9 extra companions</strong> for the Greenhill infiltration.</li>\n      <li><strong>Upgrading from v1&ndash;v4 Bundle Releases:</strong> Verify game files in Steam first to restore vanilla asset bundles, then extract <code>PKRecruitmentPatch.dll</code> into <code>BepInEx/plugins/</code>. Existing saves remain fully compatible.</li>\n    </ul>\n    <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/16\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-primary btn-sm\"><span>Download PKRecruitmentPatch v5 on Nexus Mods &rarr;</span></a>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section id=\"suikoden-companion-updates\" style=\"margin-bottom: 2.25rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.5rem; margin: 0;\">Suikoden II Companion Plugin Updates</h2>\n      <span class=\"tag tag-cyan\">BepInEx 6 Plugins</span>\n    </div>\n    <ul style=\"color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem; padding-left: 1.25rem; margin: 0 0 1.25rem; list-style: disc;\">\n      <li><strong>Open Paths Mod (PKOpenPaths v1.1.0 &bull; Dec 14):</strong> Unlocks <strong>Kyaro Big Tree Early Treasure &amp; Overlook</strong> (<code>va05</code>/<code>va13</code>: Hunter Orb, Trio Painting, 80 Potch, Tenzan Pass overlook) and adds standalone <strong>Rockaxe Castle Dungeon Escape Talisman</strong> (<code>vi06</code>), alongside Cave of the Wind boulders (<code>vd06</code>), Tinto Mines shortcuts (<code>vg02</code>/<code>vg15</code>), and early Forest Village Armor Shop door (<code>ve02</code>). <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/17\" target=\"_blank\" rel=\"noopener noreferrer\">Download on Nexus Mods &rarr;</a></li>\n      <li><strong>Kraken Patch (SquidFam v1.3.0):</strong> Genuine non-star family recruitment at Castle HQ Docks (<code>vk22</code>) for Abizboah (Lv 46), Rulodia (Lv 40), and Chuchara (Lv 40) with triple jump fanfare, rewritten 8-language dialogue, Tinto Mines flag auto-sync, and early Chuchara timing fixes. <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/18\" target=\"_blank\" rel=\"noopener noreferrer\">Download on Nexus Mods &rarr;</a></li>\n      <li><strong>S2 NPC Bath Patch (PKS2BathNPCPatch v1.0.5):</strong> Adds <code>FuroEnd</code> non-combatant HP guard, forensic sprite atlas audit purging 9 unfinished sprites, and native vignette &amp; gender routing protection. <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/44\" target=\"_blank\" rel=\"noopener noreferrer\">Download on Nexus Mods &rarr;</a></li>\n    </ul>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section id=\"save-editors-update\" style=\"margin-bottom: 2.25rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.5rem; margin: 0;\">Suikoden I &amp; II Save Editors &mdash; Bright Shield v2.1.2 &amp; Soul Eater v0.2.0</h2>\n      <span class=\"tag tag-emerald\">New Release + Update</span>\n    </div>\n    <ul style=\"color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem; padding-left: 1.25rem; margin: 0 0 1.25rem; list-style: disc;\">\n      <li><strong>Soul Eater Save Editor (Suikoden I, v0.1.0 &rarr; v0.2.0):</strong> New native Rust desktop save editor (<code>SoulEater.exe</code>) with 130 embedded S1 portraits, silent immutable <code>backups/*.bak</code> diff/restore &amp; <code>.zip</code> snapshots, full General / Recruits / Combatants / Weapon Rune Pieces / Key Items &amp; Rock's Warehouse / Castle HQ / Event Flags editing, 9-language localization, and 18 corrected character IDs.</li>\n      <li><strong>Bright Shield Save Editor (Suikoden II, v2.1.1 &rarr; v2.1.2):</strong> Fixed unappraised inventory item decoding (<code>use_cnt</code> bit 7), Guardian Deity blueprint &amp; statue bit mapping, Kraken Family &amp; Feather/Ayda flag resets, Clive Quest Event Timer, and Tetsu's Bath House Decor &amp; Cutscene Presets.</li>\n    </ul>\n    <a href=\"project-suisaveeditor.html\" class=\"btn btn-primary btn-sm\"><span>Visit Save Editors Project Page &rarr;</span></a>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section id=\"ecr-enhanced-update\" style=\"margin-bottom: 1.25rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.5rem; margin: 0;\">Eiyuden Chronicle: Rising &mdash; ECR Enhanced</h2>\n      <span class=\"tag tag-emerald\">New Project</span>\n    </div>\n    <div class=\"hero-banner-container\" style=\"margin: 0 auto 1.25rem;\" onclick=\"openLightbox('assets/ecr/ecr-enhanced-cover.webp', 'ECR Enhanced — Eiyuden Chronicle: Rising Mod & Performance Suite')\">\n      <img src=\"assets/ecr/ecr-enhanced-cover.webp\" alt=\"ECR Enhanced Cover Banner\" class=\"hero-banner-img\" loading=\"lazy\" width=\"1024\" height=\"576\" decoding=\"async\">\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1rem;\">\n      Full QoL, gameplay, texture, and URP performance suite for <em>Eiyuden Chronicle: Rising</em> with full <strong>Steam Deck / Proton</strong> support and a live <code>F1</code> / <code>L3 + R3</code> overlay menu localized in all <strong>11 in-game languages</strong>: 100 scrollable manual save slots, expanded Baqua limit, unlimited resource bag, title screen backgrounds, town party swap, true pause, optional gameplay multipliers &amp; hotkeys (<code>F2</code>&ndash;<code>F12</code>), custom button prompts &amp; textures, URP 3D resolution scale &amp; post-processing controls, and optional hidden Developer Debug Menus.\n    </p>\n    <div style=\"display: flex; gap: 0.75rem; flex-wrap: wrap;\">\n      <a href=\"project-ecr-enhanced.html\" class=\"btn btn-primary btn-sm\"><span>View ECR Enhanced Project Page &rarr;</span></a>\n      <a href=\"https://www.nexusmods.com/eiyudenchroniclerising/mods/2\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-secondary btn-sm\"><span>Download on Nexus Mods &rarr;</span></a>\n    </div>\n  </section>\n</div>",
    "wordCount": 620,
    "readingTime": "4 min read"
  },
  {
    "id": "tag:denoffao.me,2026:post-suikoden-2-overlay-a12-debug-kitchen-cheat",
    "slug": "2026-suikoden-2-overlay-a12-debug-hidden-kitchen-cheat",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Unlocking Suikoden II's Hidden Kitchen Debug Cheat",
    "published": "2026-12-14T02:00:00.000Z",
    "updated": "2026-12-14T02:00:00.000Z",
    "year": 2026,
    "dateFormatted": "Dec 14, 2026",
    "categories": [
      "Suikoden 2",
      "Reverse Engineering",
      "Project Kyaro",
      "HD Remaster",
      "Tech Notes"
    ],
    "excerpt": "While poking through leftover developer code in Suikoden II HD Remaster, we found a hidden testing shortcut tucked inside Genkaku's kitchen in Kyaro Town that hands out both the Bright Shield Orb and Dark Sword Orb — locked behind an unused switch and a funny capitalization typo.",
    "thumbnail": "assets/blog/s2-overlay-a12-dark-sword.jpg",
    "imageCount": 2,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n  <div class=\"hero-banner-container\" style=\"margin: 0 auto 1.5rem;\" onclick=\"openLightbox('assets/blog/s2-overlay-a12-bright-shield.jpg', 'Obtained Bright Shield Orb — Hidden Kitchen Debug Cheat in Genkaku\\'s House')\">\n    <img src=\"assets/blog/s2-overlay-a12-bright-shield.jpg\" alt=\"Obtained Bright Shield Orb in Genkaku's Kitchen\" class=\"hero-banner-img\" width=\"1024\" height=\"576\" decoding=\"async\">\n  </div>\n  <p class=\"lead-paragraph\" style=\"font-size: 1.08rem; line-height: 1.7; color: var(--text-off-white); margin-bottom: 1.5rem;\">\n    While looking through leftover developer tools in the <strong>Suikoden II HD Remaster</strong> Unity build (<code>GameAssembly.dll</code>), we stumbled across a mysterious debug script called <code>Overlay_A12_Debug</code>. At first glance, it looked like completely unused code &mdash; nothing seemed to call it directly, and all it did was scan your party bag for two specific runes. Digging a little deeper, we realized it wasn't orphaned at all: it's a leftover developer testing shortcut hidden right inside <strong>Genkaku's kitchen in Kyaro Town</strong>, locked behind an unused story flag <em>and</em> a hilarious capitalization typo.\n  </p>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.4rem; margin: 0;\">1. Hidden Behind the \"Hidden Stash of Snacks\"</h2>\n      <span class=\"tag tag-cyan\">Kyaro Town &middot; va12</span>\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1rem;\">\n      If you've ever explored Genkaku's house in Kyaro Town (map <code>va12</code>), you probably remember checking the kitchen counter right beside the stove and the Foot-Washing Pail. Normally, examining that spot just gives you a cute bit of flavor text: <strong>\"Hidden Stash of Snacks.\"</strong>\n    </p>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0;\">\n      Wired to that exact same spot, however, is a second, hidden event (<strong>Event 19</strong>) meant for testing. Under normal play, its gate flag (<code>event_flag[0x3C] &amp; 0x04</code>) is always off, so the game falls through to the snacks message. Flip that flag on, and examining the counter instead hands you two of the most iconic runes in <strong>Suikoden II</strong> &mdash; the <strong>Bright Shield Orb</strong> and the <strong>Dark Sword Orb</strong> &mdash; before triggering <code>Overlay_A12_Debug</code> and clearing the flag right back to off.\n    </p>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2rem;\">\n    <div style=\"background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(251, 191, 36, 0.35); border-left: 4px solid #fbbf24; border-radius: 8px; padding: 1.25rem 1.5rem;\">\n      <h3 style=\"color: #fbbf24; font-size: 1.15rem; margin: 0 0 0.65rem 0;\">Why It Never Works in the Unmodded Remaster: A Single Typo</h3>\n      <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.94rem; margin: 0 0 0.75rem 0;\">\n        Even if you turn that hidden kitchen flag on in memory, the debug script still won't actually run in an unmodded copy of the HD Remaster. The reason is a classic one-letter capitalization mismatch between two lookup tables in <code>area_func</code>:\n      </p>\n      <pre style=\"background: rgba(10, 16, 28, 0.88); border: 1px solid rgba(251, 191, 36, 0.25); border-radius: 6px; padding: 0.85rem 1rem; overflow-x: auto; font-size: 0.85rem; line-height: 1.55; color: #fef08a; margin: 0 0 0.75rem 0;\"><code>// Registered in eventOverlayFuncTbl (case-sensitive Dictionary):\n\"Overlay_A12_Debug_Init\"  // uppercase 'A'\n\n// Looked up by va12 via g_area_func_name[27]:\n\"Overlay_a12_Debug_Init\"  // lowercase 'a'</code></pre>\n      <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.94rem; margin: 0;\">\n        Because <code>eventOverlayFuncTbl</code> checks for an exact, case-sensitive match, it never finds the script and quietly falls back to <code>DummyOverlayFunc</code>.\n      </p>\n    </div>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.4rem; margin: 0;\">2. Fixing the Typo &amp; Triggering It In-Game</h2>\n      <span class=\"tag tag-emerald\">Live Verified</span>\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1.25rem;\">\n      To see what it actually does, we added a quick Harmony patch in our dev mod (<code>PKDev</code>) that aliases <code>\"Overlay_a12_Debug_Init\"</code> to <code>Overlay_A12_Debug</code> and flips <code>event_flag[0x3C] |= 0x04</code> when walking into Genkaku's house. Stepping up to the kitchen counter immediately popped both rune messages back-to-back:\n    </p>\n    <div class=\"hero-banner-container\" style=\"margin: 0 auto 1.25rem;\" onclick=\"openLightbox('assets/blog/s2-overlay-a12-dark-sword.jpg', 'Obtained Dark Sword Orb — Triggered in Genkaku\\'s Kitchen')\">\n      <img src=\"assets/blog/s2-overlay-a12-dark-sword.jpg\" alt=\"Obtained Dark Sword Orb in Genkaku's Kitchen\" class=\"hero-banner-img\" loading=\"lazy\" width=\"1024\" height=\"576\" decoding=\"async\">\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1rem;\">\n      The moment you dismiss the <strong>Dark Sword Orb</strong> popup, <code>Overlay_A12_Debug.Entry()</code> kicks in. Instead of leaving both orbs sitting in your party bag, it calls <code>G2_SYS.G2_min_item_move</code> to pull them straight out and assign them directly to their rightful owners &mdash; the <strong>Bright Shield Orb</strong> goes to <strong>Riou</strong> (<code>chano = 1</code>), and the <strong>Dark Sword Orb</strong> goes to <strong>Jowy</strong> (<code>chano = 80</code>):\n    </p>\n    <pre style=\"background: rgba(10, 16, 28, 0.92); border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 8px; padding: 1rem 1.25rem; overflow-x: auto; font-size: 0.84rem; line-height: 1.6; color: #e2e8f0; margin: 0 0 1rem 0;\"><code>[OverlayA12DebugPatch] Resolved 'Overlay_a12_Debug_Init' -&gt; Overlay_A12_Debug\n[OverlayA12DebugPatch] [BEFORE] Bag slot 19: Bright Shield Orb | Bag slot 20: Dark Sword Orb\n[OverlayA12DebugPatch] [AFTER]  Both orbs moved out of party bag to Riou &amp; Jowy\n[S2 FLAG OFF] event_flag[0x3C] &amp;= ~0x04\n[TextDebug]   \"     Hidden Stash of Snacks\"</code></pre>\n    <p style=\"color: var(--text-muted); font-size: 0.9rem; margin: 0;\">\n      As soon as it finishes, Event 19 resets <code>event_flag[0x3C] &amp; 0x04</code> back to off. Check the counter again and you're right back to <em>\"Hidden Stash of Snacks\"</em> &mdash; leaving behind a fun little piece of HD Remaster developer testing history tucked away in Kyaro Town.\n    </p>\n  </section>\n</div>",
    "wordCount": 410,
    "readingTime": "2 min read"
  },
  {
    "id": "tag:denoffao.me,2026:post-windows-11-26h2-classic-context-menu",
    "slug": "2026-windows-11-26h2-classic-context-menu-fix",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "How to Restore the Classic Windows Context Menu on Windows 11 26H2",
    "published": "2026-12-09T02:00:00.000Z",
    "updated": "2026-12-09T02:00:00.000Z",
    "year": 2026,
    "dateFormatted": "Dec 9, 2026",
    "categories": [
      "Windows 11",
      "Tech Notes",
      "Tutorials",
      "Registry"
    ],
    "excerpt": "The classic single-CLSID registry tweak ({86ca1aa0-...}) no longer works on its own in Windows 11 26H2. Here is the updated dual-CLSID registry method, the TreatAs conflict to watch out for (Nilesoft Shell), and the ViVeTool fallback.",
    "thumbnail": "assets/blog/win11-classic-context-menu.png",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n  <div class=\"hero-banner-container\" style=\"margin: 0 auto 1.5rem;\" onclick=\"openLightbox('assets/blog/win11-classic-context-menu.png', 'How to Restore the Classic Windows Context Menu on Windows 11 26H2')\">\n    <img src=\"assets/blog/win11-classic-context-menu.png\" alt=\"Restore Classic Windows 11 Context Menu\" class=\"hero-banner-img\" width=\"1024\" height=\"576\" decoding=\"async\">\n  </div>\n  <p class=\"lead-paragraph\" style=\"font-size: 1.08rem; line-height: 1.7; color: var(--text-off-white); margin-bottom: 1.5rem;\">\n    If you recently updated to <strong>Windows 11 26H2</strong> (Build 26340+), you may have noticed that the well-known single registry tweak to make <em>\"Show more options\"</em> the default right-click context menu no longer works on its own. Here is the updated method that works on 26H2, along with a hidden COM registry conflict that can silently break it.\n  </p>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.4rem; margin: 0;\">1. The Updated 26H2 Registry Method (Dual CLSID)</h2>\n      <span class=\"tag tag-emerald\">No Admin Required</span>\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1rem;\">\n      Previously, masking <code>{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}</code> in <code>HKCU</code> was enough to fall back to the classic right-click menu. In Windows 11 26H2, <code>Windows.UI.FileExplorer.dll</code> also uses a second CLSID (<code>{51668040-5e31-4023-bbe3-149163bd80f1}</code>). Masking <strong>both</strong> keys and restarting Explorer restores the classic menu immediately:\n    </p>\n    <pre style=\"background: rgba(10, 16, 28, 0.92); border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 8px; padding: 1rem 1.25rem; overflow-x: auto; font-size: 0.88rem; line-height: 1.6; color: #e2e8f0; margin: 0 0 1rem 0;\"><code>reg add \"HKCU\\Software\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\\InprocServer32\" /f /ve\nreg add \"HKCU\\Software\\Classes\\CLSID\\{51668040-5e31-4023-bbe3-149163bd80f1}\\InprocServer32\" /f /ve\nStop-Process -Name explorer -Force</code></pre>\n    <p style=\"color: var(--text-muted); font-size: 0.88rem; margin: 0;\">\n      Run the commands above in <strong>PowerShell</strong>. If you are using Command Prompt (<code>cmd.exe</code>), replace the third line with <code>taskkill /f /im explorer.exe &amp;&amp; start explorer.exe</code>.\n    </p>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2rem;\">\n    <div style=\"background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(251, 191, 36, 0.35); border-left: 4px solid #fbbf24; border-radius: 8px; padding: 1.25rem 1.5rem;\">\n      <h3 style=\"color: #fbbf24; font-size: 1.15rem; margin: 0 0 0.65rem 0;\">Watch Out for Third-Party <code>TreatAs</code> Redirects (e.g., Nilesoft Shell)</h3>\n      <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.94rem; margin: 0 0 0.75rem 0;\">\n        If the registry keys above still appear to do nothing, check whether a third-party context menu tool like <strong>Nilesoft Shell</strong> is (or was) registered on your system. Tools like Nilesoft Shell add a <code>TreatAs</code> subkey under:\n      </p>\n      <pre style=\"background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(251, 191, 36, 0.25); border-radius: 6px; padding: 0.75rem 1rem; overflow-x: auto; font-size: 0.85rem; color: #fef08a; margin: 0 0 0.75rem 0;\"><code>HKLM\\SOFTWARE\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\\TreatAs</code></pre>\n      <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.94rem; margin: 0;\">\n        In Windows COM, <code>TreatAs</code> takes precedence over <code>InprocServer32</code>. Because <code>HKCR</code> merges <code>HKCU</code> with <code>HKLM</code>, an active <code>TreatAs</code> key in <code>HKLM</code> completely bypasses your <code>HKCU</code> override. Disable or unregister the third-party shell extension first, then apply the dual-CLSID commands above.\n      </p>\n    </div>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.85rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.4rem; margin: 0;\">2. Fallback for Newer 26H2 Flights (ViVeTool)</h2>\n      <span class=\"tag tag-cyan\">Admin + Reboot</span>\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1rem;\">\n      On certain 26H2 cumulative updates or Insider flights, Microsoft's updated context menu feature flag can ignore the CLSID fallback altogether. If that happens, download <a href=\"https://github.com/thebookisclosed/ViVe/releases\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); text-decoration: underline;\">ViVeTool</a>, open an <strong>Administrator</strong> terminal, disable feature ID <code>60813048</code>, and reboot:\n    </p>\n    <pre style=\"background: rgba(10, 16, 28, 0.92); border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 8px; padding: 1rem 1.25rem; overflow-x: auto; font-size: 0.88rem; line-height: 1.6; color: #e2e8f0; margin: 0;\"><code>vivetool /disable /id:60813048</code></pre>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 1rem;\">\n    <h2 style=\"color: var(--text-pure-white); font-size: 1.4rem; margin: 0 0 0.85rem 0;\">3. How to Revert to the Default Windows 11 Menu</h2>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1rem;\">\n      Want to switch back to the modern Windows 11 context menu later? Delete both per-user CLSID overrides and restart Explorer:\n    </p>\n    <pre style=\"background: rgba(10, 16, 28, 0.92); border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 8px; padding: 1rem 1.25rem; overflow-x: auto; font-size: 0.88rem; line-height: 1.6; color: #e2e8f0; margin: 0;\"><code>reg delete \"HKCU\\Software\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\" /f\nreg delete \"HKCU\\Software\\Classes\\CLSID\\{51668040-5e31-4023-bbe3-149163bd80f1}\" /f\nStop-Process -Name explorer -Force</code></pre>\n  </section>\n</div>",
    "wordCount": 310,
    "readingTime": "2 min read"
  },
  {
    "id": "tag:denoffao.me,2026:post-suikoden-november-updates-save-editor-v2",
    "slug": "2026-suikoden-november-updates-and-bright-shield-v2",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Suikoden Mod Updates: Project Kyaro v2026-11-27, BepInEx Conversions & Bright Shield Save Editor v2.1",
    "published": "2026-11-26T10:00:00.000Z",
    "updated": "2026-11-27T10:00:00.000Z",
    "year": 2026,
    "dateFormatted": "Nov 27, 2026",
    "categories": [
      "Project Kyaro",
      "Suikoden",
      "Suikoden 2",
      "Mods",
      "Save Editor",
      "HD Remaster"
    ],
    "excerpt": "Suikoden I & II HD Remaster update roundup: Project Kyaro (PKCore) v2026-11-27 major update & Save General Kiba expansion, Kraken Patch, Open Paths Mod, and True Matilda Glitch Restoration converted to BepInEx plugins, plus Bright Shield Save Editor v2.1.0.",
    "thumbnail": "assets/mods/project-kyaro-update-banner.webp",
    "imageCount": 5,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n  <p class=\"lead-paragraph\" style=\"font-size: 1.05rem; line-height: 1.65; color: var(--text-off-white); margin-bottom: 1.5rem;\">\n    A roundup of my November <strong>Suikoden I &amp; II HD Remaster</strong> updates: <strong>Project Kyaro (PKCore) v2026-11-27</strong> hotfixes &amp; Save General Kiba expansion, <strong>Kraken Patch</strong>, <strong>Open Paths Mod</strong>, and <strong>True Matilda Glitch Restoration</strong> converted into <strong>BepInEx plugins</strong>, plus the <strong>Bright Shield Save Editor v2.1.0</strong> native Windows desktop build.\n  </p>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2.25rem;\">\n    <div style=\"display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\n      <h2 style=\"color: var(--text-pure-white); font-size: 1.45rem; margin: 0;\">Project Kyaro (PKCore) &mdash; 2026-11-27 Major Update</h2>\n      <span class=\"tag tag-emerald\">Major Release</span>\n    </div>\n    <div class=\"hero-banner-container\" style=\"margin: 0 auto 1.25rem 0;\" onclick=\"openLightbox('assets/mods/project-kyaro-update-banner.webp', 'Project Kyaro (PKCore) — 2026-11-27 Major Update')\">\n      <img src=\"assets/mods/project-kyaro-update-banner.webp\" alt=\"Project Kyaro Update Banner\" class=\"hero-banner-img\" loading=\"lazy\" width=\"1024\" height=\"576\" decoding=\"async\">\n    </div>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; font-size: 0.95rem; margin: 0 0 1rem;\">\n      Stand-alone <code>PKBattlePatch</code>, <code>PKButtonPrompts</code>, and <code>PKReplayPlus</code> DLLs are now consolidated directly into <code>PKCore.dll</code> (delete your existing <code>PKCore</code> folder before installing). Highlights include:\n    </p>\n    <ul style=\"color: var(--text-secondary); line-height: 1.7; font-size: 0.95rem; padding-left: 1.25rem; margin: 0 0 1.25rem; list-style: disc;\">\n      <li><strong>Save General Kiba &amp; L'Renouille War Unit (S2):</strong> With all 108 Stars recruited (<code>EnableSaveKiba</code>), prevents Kiba's scripted death at Mercenary Fortress Ruins, restores him to Dunan Castle HQ with new dialogue and epilogue card, and deploys him as a standalone general unit in War Battle 16.</li>\n      <li><strong>Bright Shield Rune Enhancement (S2):</strong> <em>Great Blessing</em> now also applies Clay Guardian (1.5x DEF), <em>Shining Light</em> adds 2x recruit count to magic damage, and <em>Battle Oath</em> adds an independent 50% Awakened roll alongside Anger.</li>\n      <li><strong>Cook-Off Live Score Helper, Infinite Loop &amp; Accuracy Fixes (S2):</strong> Live judge ratings (/20) and top-5 menu recommendations, infinite 12-chef circuit loop with cooldown control, Tetsu flag fix, plus fixed dish score mismatches (<em>Sunomono</em> &amp; <em>Flaming Sea</em>) and active judge taste detection.</li>\n      <li><strong>Clive Quest Replay, Final Boss Gauntlet &amp; Epilogue Restoration (S2):</strong> Replayable Clive pursuit questline, configurable L'Renouille Final Boss Gauntlet replay, repeatable Guardian Deity statue rewards, and restored Leona Tavern &amp; Castle Minigames in the epilogue (restricted to post-Beast Rune to prevent earlier story crashes).</li>\n      <li><strong>Battle &amp; Combat Overhaul (S1 &amp; S2):</strong> Configurable Battle Camera Zoom-Out (125% default), live Enemy Level &amp; HP in target selection, Memory Auto-Battle, Smart After-Battle Healing, streamlined reusable Command Runes, and Freed Y / Chuchara Medium-range overrides.</li>\n      <li><strong>Performance, Display &amp; Stability:</strong> Persistent disk caching for Save Slot party portraits (eliminating scroll stutter), true Win32 Floating Borderless Window Mode, runtime mouse cursor toggle, and a mid-battle Soft Reset crash fix.</li>\n    </ul>\n    <a href=\"project-kyaro-pc.html#changelog\" class=\"btn btn-primary btn-sm\">\n      <span>View Full Project Kyaro Changelog &rarr;</span>\n    </a>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 2.25rem;\">\n    <h2 style=\"color: var(--text-pure-white); font-size: 1.45rem; margin-bottom: 1rem;\">Mods Converted to BepInEx Plugins</h2>\n    <div class=\"feature-grid\">\n      <article class=\"feature-card\" style=\"display: flex; flex-direction: column;\">\n        <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/14\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"display: block; border-radius: 6px; overflow: hidden; margin-bottom: 0.85rem; border: 1px solid rgba(255,255,255,0.12);\">\n          <img src=\"assets/mods/14-1793786019-1111914935.png\" alt=\"True Matilda Glitch Restoration\" loading=\"lazy\" width=\"600\" height=\"338\" style=\"width: 100%; height: auto; display: block;\">\n        </a>\n        <div class=\"feature-card-header\" style=\"justify-content: space-between;\">\n          <span class=\"tag tag-emerald\">BepInEx Plugin</span>\n          <span class=\"tag font-mono\">Nexus Mods</span>\n        </div>\n        <h3 class=\"feature-card-title\" style=\"font-size: 1.15rem; margin: 0.4rem 0; color: #fff;\">True Matilda Glitch Restoration</h3>\n        <p class=\"feature-card-desc\" style=\"margin-bottom: 1rem; flex-grow: 1;\">\n          Converted into a BepInEx plugin! The border gate visual is now synced with the hitbox, so you can actually recreate and see yourself pushing the gate/wall just like on the original PS1 (or configure it to just stay open).\n        </p>\n        <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/14\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-primary btn-sm\" style=\"width: 100%; justify-content: center;\">\n          <span>Download on Nexus Mods &rarr;</span>\n        </a>\n      </article>\n\n      <article class=\"feature-card\" style=\"display: flex; flex-direction: column;\">\n        <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/18\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"display: block; border-radius: 6px; overflow: hidden; margin-bottom: 0.85rem; border: 1px solid rgba(255,255,255,0.12);\">\n          <img src=\"assets/mods/18-1746327126-166158825.png\" alt=\"Kraken Patch\" loading=\"lazy\" width=\"600\" height=\"338\" style=\"width: 100%; height: auto; display: block;\">\n        </a>\n        <div class=\"feature-card-header\" style=\"justify-content: space-between;\">\n          <span class=\"tag tag-emerald\">BepInEx Plugin</span>\n          <span class=\"tag font-mono\">Nexus Mods</span>\n        </div>\n        <h3 class=\"feature-card-title\" style=\"font-size: 1.15rem; margin: 0.4rem 0; color: #fff;\">Kraken Patch</h3>\n        <p class=\"feature-card-desc\" style=\"margin-bottom: 1rem; flex-grow: 1;\">\n          Now a standalone BepInEx plugin with early Chuchara recruitment at the HQ Docks (once Viki and Badeaux join), giving you the full Kraken family (Chuchara, Abizboah, and Rulodia) while saving your Listening Crystals for Feather and Siegfried.\n        </p>\n        <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/18\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-primary btn-sm\" style=\"width: 100%; justify-content: center;\">\n          <span>Download on Nexus Mods &rarr;</span>\n        </a>\n      </article>\n\n      <article class=\"feature-card\" style=\"display: flex; flex-direction: column;\">\n        <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/17\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"display: block; border-radius: 6px; overflow: hidden; margin-bottom: 0.85rem; border: 1px solid rgba(255,255,255,0.12);\">\n          <img src=\"assets/mods/17-1745535249-663424833.png\" alt=\"Open Paths Mod\" loading=\"lazy\" width=\"600\" height=\"338\" style=\"width: 100%; height: auto; display: block;\">\n        </a>\n        <div class=\"feature-card-header\" style=\"justify-content: space-between;\">\n          <span class=\"tag tag-emerald\">BepInEx Plugin</span>\n          <span class=\"tag font-mono\">Nexus Mods</span>\n        </div>\n        <h3 class=\"feature-card-title\" style=\"font-size: 1.15rem; margin: 0.4rem 0; color: #fff;\">Open Paths Mod</h3>\n        <p class=\"feature-card-desc\" style=\"margin-bottom: 1rem; flex-grow: 1;\">\n          Converted to a BepInEx plugin! Automatically clears the Tinto Mines shortcut rocks, solves the Cave of the Wind boulder puzzle, and now also unlocks the Forest Village Armor Shop door early.\n        </p>\n        <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/17\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-primary btn-sm\" style=\"width: 100%; justify-content: center;\">\n          <span>Download on Nexus Mods &rarr;</span>\n        </a>\n      </article>\n    </div>\n  </section>\n\n  <hr class=\"rpg-divider\">\n\n  <section style=\"margin-bottom: 1.5rem;\">\n    <h2 style=\"color: var(--text-pure-white); font-size: 1.45rem; margin-bottom: 0.75rem;\">Bright Shield Save Editor v2.1.0</h2>\n    <p style=\"color: var(--text-secondary); line-height: 1.65; margin-bottom: 1rem; font-size: 0.95rem;\">\n      The Suikoden II Save Editor is now <strong>Bright Shield Save Editor v2.1.0</strong> &mdash; a fast, native Windows desktop app (<code>BrightShield.exe</code>) replacing browser overhead with instant tab switching and low memory usage (with the Web and Tauri v1.4.14 editions still available).\n    </p>\n    <ul style=\"color: var(--text-secondary); line-height: 1.7; font-size: 0.93rem; padding-left: 1.25rem; margin: 0 0 1.25rem; list-style: disc;\">\n      <li><strong>Auto-Scanned Saves Tab:</strong> Automatically detects saves with character portraits, search, and sorting.</li>\n      <li><strong>Backups &amp; Snapshots:</strong> Immutable <code>backups\\*.bak</code> files, a <strong>Restore Diff Modal</strong>, and full <code>.zip</code> backup snapshots.</li>\n      <li><strong>9 Languages &amp; Bundled Fonts:</strong> EN, JA, DE, ES, FR, IT, and 简/繁中文 with bundled Noto Sans CJK &amp; icons.</li>\n      <li><strong>6 Base Themes &amp; 6 Accent Themes:</strong> Includes the new Dark Red base theme.</li>\n      <li><strong>Expanded Save Tools:</strong> Tessai's Hammers, S1 Transfer Card, location hints, and character Copy/Paste.</li>\n    </ul>\n    <div class=\"hero-banner-container\" style=\"margin: 0 auto 1.5rem 0;\" onclick=\"openLightbox('assets/mods/suisaveeditor-banner.png', 'Bright Shield Save Editor v2.1.0')\">\n      <img src=\"assets/mods/suisaveeditor-banner.png\" alt=\"Bright Shield Save Editor v2.1.0\" class=\"hero-banner-img\" loading=\"lazy\" width=\"1024\" height=\"679\" decoding=\"async\">\n    </div>\n    <div class=\"btn-row-center\" style=\"justify-content: flex-start; gap: 0.75rem; flex-wrap: wrap;\">\n      <a href=\"https://faospark.github.io/suisaveeditor/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-primary btn-sm\">\n        <span>Download / Launch Save Editor &rarr;</span>\n      </a>\n      <a href=\"project-suisaveeditor.html\" class=\"btn btn-secondary btn-sm\">\n        <span>View Full Project Page &rarr;</span>\n      </a>\n    </div>\n  </section>\n</div>",
    "wordCount": 495,
    "readingTime": "3 min read"
  },
  {
    "id": "tag:denoffao.me,2026:post-project-kyaro-realignment",
    "slug": "2026-project-kyaro-realignment",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Project Kyaro: Realignment (Update: Called Off)",
    "published": "2026-10-25T10:00:00.000Z",
    "updated": "2026-11-21T10:00:00.000Z",
    "year": 2026,
    "dateFormatted": "Nov 21, 2026 (Orig. Oct 25, 2026)",
    "categories": [
      "Project Kyaro",
      "Suikoden",
      "Suikoden 2",
      "Mods",
      "Project Direction"
    ],
    "excerpt": "Update (Nov 21, 2026): The proposed plan to split Project Kyaro into standalone components is officially called off due to Nexus Mods collapsing multiple uploads into one slot—we are sticking with Project Kyaro as a unified suite.",
    "thumbnail": "assets/kyaro/project-kyaro-realignment.png",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n\n  <div class=\"separator\" style=\"clear: both; text-align: center; margin: 0 0 2rem 0;\">\n    <a href=\"assets/kyaro/project-kyaro-realignment.png\" target=\"_blank\" rel=\"noopener noreferrer\">\n      <img src=\"assets/kyaro/project-kyaro-realignment.png\" class=\"blog-embedded-img\" loading=\"lazy\" decoding=\"async\" onclick=\"openLightbox('assets/kyaro/project-kyaro-realignment.png', 'Project Kyaro Realignment — Announcement Banner'); return false;\" alt=\"Project Kyaro Realignment Banner\" style=\"max-width: 100%; border: 2px solid var(--accent-cyan, #38bdf8); border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.6);\" />\n    </a>\n  </div>\n<!-- Update Section: November 21, 2026 -->\r\n        <section aria-labelledby=\"update-nov-21-2026\" style=\"background: rgba(251, 191, 36, 0.06); border: 1px solid rgba(251, 191, 36, 0.35); border-left: 4px solid #fbbf24; border-radius: 10px; padding: 1.75rem 2rem; margin-bottom: 2.5rem;\">\r\n          <div style=\"display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;\">\r\n            <div style=\"display: flex; align-items: center; gap: 0.65rem; color: #fbbf24; font-weight: 700; font-size: 1.25rem;\">\r\n              <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"><polygon points=\"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2\"></polygon><line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"12\"></line><line x1=\"12\" y1=\"16\" x2=\"12.01\" y2=\"16\"></line></svg>\r\n              <h2 id=\"update-nov-21-2026\" style=\"margin: 0; font-size: 1.25rem; color: #fbbf24;\">Update &mdash; November 21, 2026: Realignment Called Off</h2>\r\n            </div>\r\n            <span class=\"tag tag-amber font-mono\">Latest Decision</span>\r\n          </div>\r\n\r\n          <p style=\"font-size: 1.1rem; color: #fff; font-weight: 500; margin-top: 0;\">\r\n            I am <strong>no longer pushing through</strong> with the proposed plan to separate Project Kyaro into standalone components. The realignment is officially called off, and we are sticking with <strong>Project Kyaro</strong> as a unified suite.\r\n          </p>\r\n\r\n          <p>\r\n            This change of plans comes down to a significant shift in how the <strong>Nexus Mods</strong> game landing page works, which I have been observing over the past couple of days. Under their new mechanism, if you are a mod author with multiple mods for the same game and you upload or update more than one mod within the same day (or over a short span of days), Nexus Mods now collapses all of those uploads into <strong>just one single slot</strong> on the game's landing page. Only one mod is displayed publicly, and users have to click further just to discover the other mods you uploaded or updated.\r\n          </p>\r\n\r\n          <p>\r\n            After uploading at least four mods within the first week, I saw firsthand how detrimental this system can be. Certain mods ended up receiving practically zero organic traffic or downloads simply because they had a lower click-through rate than the other mods they were collapsed with. The single public-facing mod receives the vast majority of downloads simply because it is the one users can actually see, while my other uploads only received traffic because of my announcement posts on external sites.\r\n          </p>\r\n\r\n          <p>\r\n            As frustrating as that Nexus Mods change is, there is a genuine silver lining in terms of maintenance. Experimenting with splitting the features apart and then bringing them back together forced me to clean up and reorganize how everything is structured inside Project Kyaro. Through that process, I ended up developing a much cleaner internal system that will make maintaining and updating the suite far easier going forward.\r\n          </p>\r\n\r\n          <p style=\"margin-bottom: 0; color: #fef08a; font-weight: 600;\">\r\n            So for now, the realignment is done and won't be moving forward. We are sticking with Project Kyaro, and some of the other standalone mods may even be reabsorbed back into Project Kyaro down the line.\r\n          </p>\r\n        </section>\r\n\r\n        <hr class=\"rpg-divider\" style=\"margin: 2rem 0 1.75rem 0;\">\r\n\r\n        <div style=\"display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.25rem; color: var(--text-muted); font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 600;\">\r\n          <span>Original Announcement &mdash; October 25, 2026</span>\r\n        </div>\r\n        \r\n        <p style=\"font-size: 1.15rem; color: #fff; line-height: 1.75; font-weight: 500;\">\r\n          Today, I woke up excited to release a new version of <strong>Project Kyaro</strong>. But after spending some time reading through old notes, patch logs, and feedback, something finally clicked.\r\n        </p>\r\n\r\n        <p>\r\n          Project Kyaro has grown far beyond what it originally set out to be. At its current size, continuing to add feature after feature is no longer sustainable. More importantly, I feel like the project has reached a point where it needs a clearer direction instead of simply becoming a collection of everything I find interesting or useful. I guess that’s what you get when every month I am updating and adding 1 or two more features.\r\n        </p>\r\n\r\n        <p>\r\n          Unlike <strong><a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/4\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); text-decoration: underline;\">SuikodenFix</a></strong>, which has a very focused goal of improving gameplay, Project Kyaro has expanded into many different areas. While it started as a graphical and visual enhancement project, it has gradually evolved to include gameplay tweaks, battle-related changes, quality-of-life features, game-specific patches, and much more. As much as I enjoy adding new features, I've realized that Project Kyaro needs an identity of its own.\r\n        </p>\r\n\r\n        <!-- Executive Decision Callout Box -->\r\n        <div class=\"nexus-quote-box warning\" style=\"margin: 2rem 0; padding: 1.5rem 1.75rem;\">\r\n          <div style=\"display: flex; align-items: center; gap: 0.65rem; color: #fbbf24; font-weight: 700; font-size: 1.1rem; margin-bottom: 0.5rem;\">\r\n            <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"><polygon points=\"7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2\"></polygon><line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"12\"></line><line x1=\"12\" y1=\"16\" x2=\"12.01\" y2=\"16\"></line></svg>\r\n            <span>Executive Decision</span>\r\n          </div>\r\n          <p style=\"margin: 0; color: #fef08a; font-size: 1.12rem; font-weight: 600; line-height: 1.6;\">\r\n            Today, I made an executive decision to realign the future of the project.\r\n          </p>\r\n        </div>\r\n\r\n        <p>\r\n          While reviewing the most recent build, I noticed that the configuration file alone now contains <strong>65 options</strong>. That doesn't even include the improvements that are permanently integrated into the mod and don't appear as configurable settings. I was also preparing to add roughly 10 more options before stopping to reconsider the direction I was taking.\r\n        </p>\r\n\r\n        <!-- Visual Dilemma Box -->\r\n        <div class=\"nexus-quote-box anecdote\" style=\"margin: 2rem 0; padding: 1.5rem 1.75rem;\">\r\n          <div style=\"display: flex; align-items: center; gap: 0.65rem; color: var(--accent-cyan); font-weight: 700; font-size: 1.1rem; margin-bottom: 0.5rem;\">\r\n            <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><line x1=\"12\" y1=\"16\" x2=\"12\" y2=\"12\"></line><line x1=\"12\" y1=\"8\" x2=\"12.01\" y2=\"8\"></line></svg>\r\n            <span>The Presentation Dilemma</span>\r\n          </div>\r\n          <p style=\"margin: 0; color: #e2e8f0; font-size: 1.02rem; line-height: 1.7;\">\r\n            Looking at the Nexus Mods page from a new user's perspective, I realized that at first glance most people see Project Kyaro as a graphical mod. That is understandable, given how it is presented. The problem is that many users are probably unaware that it also contains gameplay-related features, such as the <strong>War Battle Patch</strong> and other non-graphical additions that have been introduced over time.\r\n          </p>\r\n        </div>\r\n\r\n        <p>\r\n          I suspect many players don't even realize some of these features exist because they are buried beneath a presentation that is primarily focused on visuals. No matter how many times I describe Project Kyaro as a \"modding suite,\" the first impression people get is that it is a graphics mod, and first impressions tend to stick.\r\n        </p>\r\n\r\n        <p style=\"font-size: 1.15rem; color: var(--accent-cyan); font-weight: 600;\">\r\n          Because of that, I've decided to split Project Kyaro into multiple mods or at least move part of it to their own mods.\r\n        </p>\r\n\r\n        <p>\r\n          This decision is not about inflating my Nexus Mods library. Trust me, I already have plenty of mods. Instead, this is about making the project easier to maintain and making it easier for users to choose exactly what they want.\r\n        </p>\r\n\r\n        <p>\r\n          Some players may dislike certain components of the project, and that's perfectly understandable. There may even be users who avoid downloading Project Kyaro altogether because of one specific feature they don't want. By separating features into larger thematic groups, users can install only the parts that interest them.\r\n        </p>\r\n\r\n        <!-- Strategy 2-Column Breakdown -->\r\n        <div class=\"feature-columns-grid\" style=\"margin: 2.25rem 0;\">\r\n          <div class=\"feature-category-card\">\r\n            <div class=\"feature-category-title\">\r\n              <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" style=\"color: #34d399;\"><polygon points=\"12 2 2 7 12 12 22 7 12 2\"></polygon><polyline points=\"2 17 12 22 22 17\"></polyline><polyline points=\"2 12 12 17 22 12\"></polyline></svg>\r\n              <span>Thematic Packages</span>\r\n            </div>\r\n            <p style=\"color: var(--text-secondary); font-size: 0.95rem; line-height: 1.65; margin: 0 0 0.75rem 0;\">\r\n              To be clear, I am not planning to turn every small idea or feature into its own stand-alone mod. The goal is to group related features together based on a shared theme or purpose. If several features naturally fit under the same category, they will be combined into a dedicated package.\r\n            </p>\r\n            <ul class=\"feature-item-list\">\r\n              <li><strong>Graphics &amp; UI Suite:</strong> High-definition portraits, textures, and interface assets.</li>\r\n              <li><strong>Gameplay &amp; Mechanics:</strong> Distinct battle-related enhancements, logic, and balance.</li>\r\n              <li><strong>Modular Flexibility:</strong> Install only the modules you truly want.</li>\r\n            </ul>\r\n          </div>\r\n\r\n          <div class=\"feature-category-card\">\r\n            <div class=\"feature-category-title\">\r\n              <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" style=\"color: #fbbf24;\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><polyline points=\"12 6 12 12 14 14\"></polyline></svg>\r\n              <span>Dedicated Standalone Releases</span>\r\n            </div>\r\n            <p style=\"color: var(--text-secondary); font-size: 0.95rem; line-height: 1.65; margin: 0 0 0.75rem 0;\">\r\n              Of course, there will be exceptions. Some features have developed their own identity over time and deserve to stand on their own.\r\n            </p>\r\n            <ul class=\"feature-item-list\">\r\n              <li><strong>The Tenzan Patch (Nexus Mods):</strong> Restores missing Chimera encounters and rare Cyclone Rune drops in Tenzan Pass. <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/36\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); text-decoration: underline;\">Nexus Mods &rarr;</a></li>\r\n              <li><strong>S1 Castle Storage Anywhere (Nexus Mods):</strong> Instant Toran Castle Vault access across towns, dungeons, and world map. <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/37\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); text-decoration: underline;\">Nexus Mods &rarr;</a></li>\r\n              <li><strong>Rune Sage Plus (Nexus Mods):</strong> Jean's Rune Shop in S1 &amp; Sajah Village Rune Shop access in S2. <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/38\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); text-decoration: underline;\">Nexus Mods &rarr;</a></li>\r\n              <li><strong>S2 NPC Bath Patch (Nexus Mods):</strong> Restores the cut 1998 PlayStation feature allowing recruited castle companions to bathe with you. <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/44\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); text-decoration: underline;\">Nexus Mods &rarr;</a></li>\r\n              <li><strong>Kraken Patch (Nexus Mods):</strong> Dedicated encounter &amp; recruitment patch for Chuchara, Abizboah, and Rulodia. <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/18\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); text-decoration: underline;\">Nexus Mods &rarr;</a></li>\r\n            </ul>\r\n          </div>\r\n        </div>\r\n\r\n        <p>\r\n          So don't be surprised if I'll be releasing smaller mods just like the Kraken patch.\r\n        </p>\r\n\r\n        <p style=\"font-size: 1.1rem; color: #fff; font-weight: 500;\">\r\n          This realignment is ultimately about preserving my sanity as a developer, improving the maintainability of the project, and giving users greater flexibility in how they customize their experience.\r\n        </p>\r\n\r\n        <p>\r\n          Thank you for your understanding, and thank you for continuing to support Project Kyaro. I appreciate everyone who has followed the project, provided feedback, reported issues, and helped it grow into what it is today.\r\n        </p>\r\n\r\n        <p style=\"color: var(--accent-cyan); font-weight: 600; font-size: 1.05rem;\">\r\n          More updates will come as this new direction takes shape.\r\n        </p>\r\n\r\n        <!-- Sign-off card -->\r\n        <div style=\"background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 8px; padding: 1.5rem; margin-top: 2.5rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;\">\r\n          <div>\r\n            <div style=\"color: #fff; font-weight: 700; font-size: 1.1rem;\">Faospark</div>\r\n            <div style=\"color: var(--text-muted); font-size: 0.88rem;\">Creator of Project Kyaro &bull; Den of Fao</div>\r\n          </div>\r\n          <div class=\"card-top-tags\">\r\n            <a href=\"project-kyaro-pc.html\" class=\"btn btn-primary btn-sm\">\r\n              <span>View PC Suite Documentation &rarr;</span>\r\n            </a>\r\n            <a href=\"https://bsky.app/profile/faospark.bsky.social\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-secondary btn-sm\" style=\"border-color: var(--accent-cyan); color: var(--accent-cyan);\">\r\n              <span>Follow on Bluesky</span>\r\n            </a>\r\n          </div>\r\n        </div>\n</div>",
    "wordCount": 1137,
    "readingTime": "6 min read"
  },
  {
    "id": "tag:denoffao.me,2026:post-new-mod-features-suikoden-remaster-october",
    "slug": "2026-new-mod-features-for-suikoden-remaster-october",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "New Mod Features for Suikoden Remaster (October)",
    "published": "2026-10-13T10:00:00.000Z",
    "updated": "2026-10-13T10:00:00.000Z",
    "year": 2026,
    "dateFormatted": "Oct 13, 2026",
    "categories": [
      "Project Kyaro",
      "Suikoden",
      "Suikoden 2",
      "Mods",
      "HD Remaster"
    ],
    "excerpt": "For your next Playthrough players who mod The HD Remaster. Project Kyaro Version 2026.10.13 was updated! Featuring Unlimited Command Runes, Unbalance Penalty Removal, Battle Party Max HP Display, Disable UI Tips Overlay, and Texture Caching & Memory Fixes...",
    "thumbnail": "assets/blog/new-mod-features-suikoden-remaster-october-2026.webp",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n  <p class=\"lead-paragraph\" style=\"font-size: 1.15rem; line-height: 1.7; color: var(--text-off-white); margin-bottom: 1.25rem;\">\n    For your next Playthrough players who mod The HD Remaster. <strong>Project Kyaro Version 2026.10.13</strong> was updated!\n  </p>\n\n  <div style=\"background: rgba(13, 23, 40, 0.85); border: 1px solid rgba(56, 189, 248, 0.35); border-left: 4px solid var(--accent-cyan, #38bdf8); border-radius: 6px; padding: 1rem 1.25rem; margin: 1.25rem 0 1.75rem 0; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;\">\n    <div>\n      <strong style=\"color: #fff; display: block; margin-bottom: 0.25rem;\">📥 Download Project Kyaro Suite (v2026.10.13)</strong>\n      <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/6\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); word-break: break-all; font-size: 0.92rem;\">https://www.nexusmods.com/suikoden1and2hdremaster/mods/6</a>\n    </div>\n    <a href=\"project-kyaro-pc.html\" class=\"btn btn-primary btn-sm\" style=\"text-decoration: none;\">PC Remaster Guide &rarr;</a>\n  </div>\n\n  <div class=\"separator\" style=\"clear: both; text-align: center; margin: 1.5rem 0 2rem 0;\">\n    <a href=\"assets/blog/new-mod-features-suikoden-remaster-october-2026.webp\" target=\"_blank\" rel=\"noopener noreferrer\">\n      <img src=\"assets/blog/new-mod-features-suikoden-remaster-october-2026.webp\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/new-mod-features-suikoden-remaster-october-2026.webp', 'New Mod Features for Suikoden Remaster (October) — Project Kyaro v2026.10.13'); return false;\" alt=\"New Mod Features for Suikoden Remaster (October) Showcase\" style=\"max-width: 100%; border: 2px solid var(--accent-cyan, #38bdf8); border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.6);\" />\n    </a>\n    <div style=\"font-size: 0.85rem; color: var(--text-muted); margin-top: 0.65rem; font-style: italic;\">\n      Project Kyaro v2026.10.13 &bull; Unlimited Command Runes, Unbalanced Penalty Removal, Battle Max HP Display, and Battle Info Box Removal.\n    </div>\n  </div>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.3rem; border-bottom: 1px solid rgba(56, 189, 248, 0.2); padding-bottom: 0.5rem;\">\n    Patch Notes - Version: 2026-10-13\n  </h3>\n\n  <div style=\"display: flex; flex-direction: column; gap: 1.15rem; margin: 1.25rem 0;\">\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 1.25rem;\">\n      <h4 style=\"margin: 0 0 0.5rem 0; color: var(--accent-cyan); font-size: 1.05rem;\">[Unlimited Command Runes]</h4>\n      <p style=\"margin: 0 0 0.65rem 0; color: var(--text-secondary); font-size: 0.95rem;\">\n        Removed 1-use-per-battle restrictions for unique character command runes in Suikoden II:\n      </p>\n      <ul style=\"margin: 0 0 0.65rem 0; padding-left: 1.35rem; color: var(--text-secondary); font-size: 0.92rem; line-height: 1.65;\">\n        <li><strong>Meg &amp; Gadget:</strong> Trick / Gadget Rune reusable every turn.</li>\n        <li><strong>Millie:</strong> Groundhog Rune reusable every turn.</li>\n        <li><strong>Shin:</strong> Spider Slay Rune reusable every turn.</li>\n        <li><strong>Oulan:</strong> Angry Dragon Rune permanently available without Fury triggers.</li>\n      </ul>\n      <p style=\"margin: 0; font-size: 0.85rem; color: var(--text-muted);\">\n        Individual toggles available under <code>[05 Game : Suikoden 2]</code>.\n      </p>\n    </div>\n\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 1.25rem;\">\n      <h4 style=\"margin: 0 0 0.5rem 0; color: var(--accent-cyan); font-size: 1.05rem;\">[Unbalance Penalty Removal]</h4>\n      <p style=\"margin: 0; color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;\">\n        Added optional removal of Unbalance status and dizzy-star animations after using powerful physical rune abilities (Titan, Falcon, Viper, Shrike, Swallow, Trick, Fire Breath, Mayfly, Lion, Unicorn, Pixie, Blue Drop).\n      </p>\n    </div>\n\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 1.25rem;\">\n      <h4 style=\"margin: 0 0 0.5rem 0; color: var(--accent-cyan); font-size: 1.05rem;\">[Battle Party Max HP Display]</h4>\n      <p style=\"margin: 0; color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;\">\n        Added <code>ShowBattleMaxHP</code> (enabled by default) under <code>[02 User Interface]</code>. Displays HP as <code>Current/Max</code> (e.g. <code>587/587</code>) in Suikoden I &amp; II battle windows. Includes automatic text resizing to prevent clipping.\n      </p>\n    </div>\n\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 1.25rem;\">\n      <h4 style=\"margin: 0 0 0.5rem 0; color: var(--accent-cyan); font-size: 1.05rem;\">[Disable UI Tips Overlay]</h4>\n      <p style=\"margin: 0; color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;\">\n        Added <code>DisableUITips</code> under <code>[02 User Interface]</code> to hide button/control prompts across gameplay screens while preserving launcher tips.\n      </p>\n    </div>\n\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 1.25rem;\">\n      <h4 style=\"margin: 0 0 0.5rem 0; color: var(--accent-cyan); font-size: 1.05rem;\">[Texture Caching &amp; Memory Fix]</h4>\n      <p style=\"margin: 0; color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;\">\n        Fixed DDS texture memory leaks and added byte caching to speed up texture swaps while reducing duplicate disk access.\n      </p>\n    </div>\n  </div>\n</div>",
    "wordCount": 195,
    "readingTime": "1 min read"
  },
  {
    "id": "tag:denoffao.me,2026:post-kupo-mods-update-10-10-2026",
    "slug": "2026-kupo-mods-update-10-10-2026",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Kupo Mods Update | 10.10.2026",
    "published": "2026-10-10T10:00:00.000Z",
    "updated": "2026-10-10T10:00:00.000Z",
    "year": 2026,
    "dateFormatted": "Oct 10, 2026",
    "categories": [
      "Final Fantasy IX",
      "Mods",
      "Kupo Mods",
      "Memoria"
    ],
    "excerpt": "Good day @FF9 Subscribers! For consideration on your next Final Fantasy IX playthrough, here are the latest Kupo Mods updates. All mods are now integrated with the custom Kupo Framework in-game settings config...",
    "thumbnail": "assets/blog/kupo-mods-update-10-10-2026.webp",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n  <p class=\"lead-paragraph\" style=\"font-size: 1.15rem; line-height: 1.7; color: var(--text-off-white); margin-bottom: 1.5rem;\">\n    Good day @FF9 Subscribers! For consideration on your next Final Fantasy IX playthrough, I'd like to share the latest Kupo Mods updates. All of the following updates are now available on Nexus Mods and will eventually be submitted to the catalog.\n  </p>\n\n  <div class=\"separator\" style=\"clear: both; text-align: center; margin: 1.5rem 0 2rem 0;\">\n    <a href=\"assets/blog/kupo-mods-update-10-10-2026.webp\" target=\"_blank\" rel=\"noopener noreferrer\">\n      <img src=\"assets/blog/kupo-mods-update-10-10-2026.webp\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/kupo-mods-update-10-10-2026.webp', 'Kupo Mod 10.10 Updates Showcase'); return false;\" alt=\"Kupo Mod 10.10 Updates Showcase\" style=\"max-width: 100%; border: 2px solid var(--accent-cyan, #38bdf8); border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.6);\" />\n    </a>\n    <div style=\"font-size: 0.85rem; color: var(--text-muted); margin-top: 0.65rem; font-style: italic;\">\n      Kupo Mod 10.10 Updates &bull; Portraits Pack, Cursors, Controller Pack, and Support Ability Cost Modifier in-game configuration menus.\n    </div>\n  </div>\n\n  <div style=\"background: rgba(245, 158, 11, 0.1); border-left: 4px solid #f59e0b; border-radius: 6px; padding: 1rem 1.25rem; margin: 1.5rem 0;\">\n    <strong style=\"color: #fbbf24; display: block; margin-bottom: 0.35rem;\">⚠️ Requirements</strong>\n    <p style=\"margin: 0; color: var(--text-secondary); font-size: 0.95rem;\">\n      <strong>Memoria Canary Version</strong> (required for compatibility):<br />\n      <a href=\"https://github.com/Albeoris/Memoria/releases/tag/canary\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); word-break: break-all;\">https://github.com/Albeoris/Memoria/releases/tag/canary</a>\n    </p>\n  </div>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.25rem; display: flex; align-items: center; gap: 0.5rem;\">\n    <span>⚙️</span> General Updates\n  </h3>\n  <p>\n    All mods listed below have now been integrated with the custom <strong>Kupo Framework</strong>, which allows you to configure options seamlessly right inside the game settings!\n  </p>\n\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.25rem; margin: 1.5rem 0;\">\n\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 1.25rem;\">\n      <h4 style=\"margin: 0 0 0.5rem 0; color: #fff; font-size: 1.05rem;\">\n        <a href=\"https://www.nexusmods.com/finalfantasy9/mods/75\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); text-decoration: none;\">Kupo Cursors &rarr;</a>\n      </h4>\n      <p style=\"font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.75rem;\">Nexus Mods</p>\n      <ul style=\"margin: 0; padding-left: 1.25rem; color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;\">\n        <li>Added Opera Omnia cursor option</li>\n      </ul>\n    </div>\n\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 1.25rem;\">\n      <h4 style=\"margin: 0 0 0.5rem 0; color: #fff; font-size: 1.05rem;\">\n        <a href=\"https://www.nexusmods.com/finalfantasy9/mods/88\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); text-decoration: none;\">Support Ability Cost Modifier &rarr;</a>\n      </h4>\n      <p style=\"font-size: 0.85rem; color: #34d399; margin-bottom: 0.75rem; font-weight: 600;\">★ Major Update</p>\n      <ul style=\"margin: 0; padding-left: 1.25rem; color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;\">\n        <li>Added additional customization options</li>\n        <li>Costs are now calculated dynamically based on the selected option</li>\n      </ul>\n    </div>\n\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 1.25rem;\">\n      <h4 style=\"margin: 0 0 0.5rem 0; color: #fff; font-size: 1.05rem;\">\n        <a href=\"https://www.nexusmods.com/finalfantasy9/mods/81\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); text-decoration: none;\">Kupo Buttons Pack &rarr;</a>\n      </h4>\n      <p style=\"font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.75rem;\">Nexus Mods</p>\n      <ul style=\"margin: 0; padding-left: 1.25rem; color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;\">\n        <li>Fixed Ivalice folder naming</li>\n        <li>Fixed incorrect texture assignment for the default Xbox buttons</li>\n        <li>Added Pixel Xbox button set</li>\n      </ul>\n    </div>\n\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 1.25rem;\">\n      <h4 style=\"margin: 0 0 0.5rem 0; color: #fff; font-size: 1.05rem;\">\n        <a href=\"https://www.nexusmods.com/finalfantasy9/mods/80\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); text-decoration: none;\">Kupo Portraits Pack &rarr;</a>\n      </h4>\n      <p style=\"font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.75rem;\">Nexus Mods</p>\n      <ul style=\"margin: 0; padding-left: 1.25rem; color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;\">\n        <li>Updated portrait specimens</li>\n        <li>Added automatic detection for alternate PCP costumes</li>\n        <li>Added Ivalician Portraits</li>\n      </ul>\n    </div>\n\n  </div>\n</div>",
    "wordCount": 165,
    "readingTime": "1 min read"
  },
  {
    "id": "tag:denoffao.me,2026:post-review-suikoden-anime-first-week",
    "slug": "2026-review-suikoden-anime-first-week",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Review Suikoden Anime First Week",
    "published": "2026-10-08T10:00:00.000Z",
    "updated": "2026-10-08T10:00:00.000Z",
    "year": 2026,
    "dateFormatted": "Oct 8, 2026",
    "categories": [
      "Suikoden 2",
      "Suikoden",
      "Anime",
      "Review"
    ],
    "excerpt": "A few days ago, several people asked me about my thoughts on the recently released Suikoden II anime, and honestly, I do have a lot of thoughts. More importantly, they're overwhelmingly positive...",
    "thumbnail": "assets/blog/suikoden-anime-review-first-week.webp",
    "imageCount": 5,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n  <p class=\"lead-paragraph\" style=\"font-size: 1.15rem; line-height: 1.7; color: var(--text-off-white); margin-bottom: 1.25rem;\">\n    A few days ago, several people asked me about my thoughts on the recently released Suikoden II anime, and honestly, I do have a lot of thoughts. More importantly, they're overwhelmingly positive.\n  </p>\n  <p>\n    To be frank, I never expected the anime to be a one-to-one adaptation of the game. We all knew that simply wasn't going to happen. A direct recreation of a 30+ hour RPG in anime form is unrealistic. Because of that, I went into it expecting changes, and surprisingly, many of those changes are things I actually appreciate.\n  </p>\n\n  <div class=\"separator\" style=\"clear: both; text-align: center; margin: 1.75rem 0 2.25rem 0;\">\n    <a href=\"assets/blog/suikoden-anime-review-first-week.webp\" target=\"_blank\" rel=\"noopener noreferrer\">\n      <img src=\"assets/blog/suikoden-anime-review-first-week.webp\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/suikoden-anime-review-first-week.webp', 'Suikoden: The Anime — First Week Review'); return false;\" alt=\"Suikoden: The Anime Title Card\" style=\"max-width: 100%; border: 2px solid var(--accent-cyan, #38bdf8); border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.6);\" />\n    </a>\n    <div style=\"font-size: 0.85rem; color: var(--text-muted); margin-top: 0.65rem; font-style: italic;\">\n      幻想水滸伝 Suikoden: The Anime &bull; First Week Impressions &amp; Adaptation Breakdown\n    </div>\n  </div>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.35rem;\">\n    The Storytelling Works\n  </h3>\n  <p>The first thing I immediately loved was the way they handled the storytelling.</p>\n  <p>Instead of showing the events at Tenzan Pass chronologically right at the beginning, the anime presents them through flashbacks. We move between Riou and Jowy's present situation after Tenzan Pass and their memories of what happened that night.</p>\n  <p>I thought that approach was fantastic.</p>\n  <p>Rather than simply watching the massacre unfold and moving on, we're experiencing it the way the characters do. They're remembering it piece by piece. They wake up, they're trying to process what happened, and the audience uncovers the truth alongside them.</p>\n  <p>That back-and-forth structure gave the first episode much more emotional weight than a straightforward retelling would have.</p>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.35rem;\">\n    The Pacing Doesn't Bother Me\n  </h3>\n  <p>I've seen one of the biggest complaints being that the anime moves too fast.</p>\n  <p>Personally, I disagree.</p>\n  <p>The reason Suikoden II felt slower when many of us played it as kids is because we were spending dozens of hours with the game. We explored every town, talked to NPCs, managed inventories, recruited Stars of Destiny, and generally took our time.</p>\n  <p>An anime doesn't have that luxury.</p>\n  <p>The creators only have a limited number of episodes and a limited runtime to tell a very large story. They don't have two extra hours to revisit every location or recreate every gameplay moment. That's simply not realistic.</p>\n  <p>Given the constraints, I actually think the pacing is appropriate. From a narrative perspective, they're moving through material at a speed that makes sense for television.</p>\n  <p>So when people criticize the anime solely for moving quickly, I don't personally find that to be a convincing criticism. It's adapting a massive RPG. Some level of compression is expected.</p>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.35rem;\">\n    Changes I Actually Liked\n  </h3>\n  <p>There are already several notable changes from the game, and most of them worked for me.</p>\n\n  <h4 style=\"color: #fff; margin: 1.5rem 0 0.75rem 0; font-size: 1.15rem;\">\n    The Tenzan Pass Massacre\n  </h4>\n  <p>One of the biggest changes that I haven't seen many people talk about is the implication that the massacre wasn't carried out exclusively by Highland soldiers.</p>\n  <p>The anime suggests that the Highland forces used Kage assassins to help execute the operation.</p>\n  <p>Honestly, that makes a lot of sense.</p>\n  <p>It's nighttime. Armored soldiers are noisy. If you're trying to quietly eliminate an entire unit and frame another nation for it, bringing in professional assassins sounds logical.</p>\n  <p>It's a small change, but one that actually strengthens the scenario.</p>\n\n  <h4 style=\"color: #fff; margin: 1.5rem 0 0.75rem 0; font-size: 1.15rem;\">\n    Jowy's Background\n  </h4>\n  <p>Another change I really liked involves Jowy.</p>\n  <p>The anime heavily implies that he already knew he was an adopted son and not a true Atreides by blood. That adds an entirely new layer to his relationship with his father and helps explain some of the resentment directed toward him.</p>\n  <p>I've always wondered whether Jowy understood why he was treated differently.</p>\n  <p>A father doesn't normally show that level of disdain toward a child without deeper reasons, especially given everything Jowy and Riou went through.</p>\n  <p>Making both Riou and Jowy adopted also creates an interesting parallel considering the legacies of the Bright Shield Rune and the Black Sword Rune.</p>\n  <p>It's a subtle addition, but I think it's a welcome one.</p>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.35rem;\">\n    The New Characters Are Interesting\n  </h3>\n  <p>The anime also introduces several characters who were either not present in the original game or are receiving much more attention than expected.</p>\n  <p>The ones that stood out most to me are:</p>\n  <ul style=\"margin: 0.75rem 0 1.25rem 0; padding-left: 1.5rem; color: var(--text-secondary); line-height: 1.7;\">\n    <li>The blue-haired shinobi.</li>\n    <li>His brown-haired companion.</li>\n    <li>Lise, who appears connected to Rowd.</li>\n    <li>The female servant of Luca Blight.</li>\n  </ul>\n\n  <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin: 1.5rem 0 1.75rem 0;\">\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; overflow: hidden; text-align: center;\">\n      <a href=\"assets/blog/suikoden-anime-char-blue-shinobi.webp\" target=\"_blank\" rel=\"noopener noreferrer\" onclick=\"openLightbox('assets/blog/suikoden-anime-char-blue-shinobi.webp', 'The blue-haired shinobi'); return false;\">\n        <img src=\"assets/blog/suikoden-anime-char-blue-shinobi.webp\" alt=\"The blue-haired shinobi\" loading=\"lazy\" style=\"width: 100%; height: 190px; object-fit: cover; display: block; border-bottom: 1px solid rgba(56, 189, 248, 0.2);\" />\n      </a>\n      <div style=\"padding: 0.65rem 0.75rem; font-size: 0.85rem; color: var(--text-secondary); font-weight: 600;\">The blue-haired shinobi</div>\n    </div>\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; overflow: hidden; text-align: center;\">\n      <a href=\"assets/blog/suikoden-anime-char-brown-companion.webp\" target=\"_blank\" rel=\"noopener noreferrer\" onclick=\"openLightbox('assets/blog/suikoden-anime-char-brown-companion.webp', 'His brown-haired companion'); return false;\">\n        <img src=\"assets/blog/suikoden-anime-char-brown-companion.webp\" alt=\"His brown-haired companion\" loading=\"lazy\" style=\"width: 100%; height: 190px; object-fit: cover; display: block; border-bottom: 1px solid rgba(56, 189, 248, 0.2);\" />\n      </a>\n      <div style=\"padding: 0.65rem 0.75rem; font-size: 0.85rem; color: var(--text-secondary); font-weight: 600;\">His brown-haired companion</div>\n    </div>\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; overflow: hidden; text-align: center;\">\n      <a href=\"assets/blog/suikoden-anime-char-lise.webp\" target=\"_blank\" rel=\"noopener noreferrer\" onclick=\"openLightbox('assets/blog/suikoden-anime-char-lise.webp', 'Lise, who appears connected to Rowd'); return false;\">\n        <img src=\"assets/blog/suikoden-anime-char-lise.webp\" alt=\"Lise, who appears connected to Rowd\" loading=\"lazy\" style=\"width: 100%; height: 190px; object-fit: cover; display: block; border-bottom: 1px solid rgba(56, 189, 248, 0.2);\" />\n      </a>\n      <div style=\"padding: 0.65rem 0.75rem; font-size: 0.85rem; color: var(--text-secondary); font-weight: 600;\">Lise (connected to Rowd)</div>\n    </div>\n    <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; overflow: hidden; text-align: center;\">\n      <a href=\"assets/blog/suikoden-anime-char-luca-servant.png\" target=\"_blank\" rel=\"noopener noreferrer\" onclick=\"openLightbox('assets/blog/suikoden-anime-char-luca-servant.png', 'The female servant of Luca Blight'); return false;\">\n        <img src=\"assets/blog/suikoden-anime-char-luca-servant.png\" alt=\"The female servant of Luca Blight\" loading=\"lazy\" style=\"width: 100%; height: 190px; object-fit: cover; display: block; border-bottom: 1px solid rgba(56, 189, 248, 0.2);\" />\n      </a>\n      <div style=\"padding: 0.65rem 0.75rem; font-size: 0.85rem; color: var(--text-secondary); font-weight: 600;\">The female servant of Luca Blight</div>\n    </div>\n  </div>\n\n  <p>These characters are receiving enough screen time that I don't think it's accidental.</p>\n  <p>My theory?</p>\n  <blockquote style=\"margin: 1.25rem 0; padding: 1rem 1.25rem; background: rgba(56, 189, 248, 0.08); border-left: 4px solid var(--accent-cyan); border-radius: 4px;\">\n    I think the anime is going to place greater emphasis on the Stars of Destiny and, more specifically, on Jowy potentially failing to gather all 108 Stars. Yes I think they will feature what was his supposed to be 108 Stars\n  </blockquote>\n  <p>That's just a theory, and I know some people won't like it, but the focus being given to these new faces makes me think there's a larger narrative purpose behind their introduction.</p>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.35rem;\">\n    The Parkour Complaints Are Weird\n  </h3>\n  <p>Another criticism I've seen is about the parkour sequence early in the episode.</p>\n  <p>Honestly, I think people need to relax.</p>\n  <p>We're talking about a world with demi-humans, magical runes, giant monsters, and superhuman warriors.</p>\n  <p>If highly trained soldiers raised under Genkaku's influence can jump across rooftops or move athletically through an environment, that's unacceptable?</p>\n  <p>Come on.</p>\n  <p>Besides, there are plenty of other visual changes people barely mention.</p>\n  <p>For example:</p>\n  <ul style=\"margin: 0.75rem 0 1.25rem 0; padding-left: 1.5rem; color: var(--text-secondary); line-height: 1.7;\">\n    <li>Riou and Jowy are wearing pants instead of leggings.</li>\n    <li>The Mercenary Fortress is much larger and on a Hill.</li>\n    <li>Genkaku, Gen, Tomo, and Tuta are introduced earlier.</li>\n    <li>Tuta's role is established almost immediately.</li>\n  </ul>\n  <p>The anime has made many adaptations, both narrative and visual. Most of them feel natural to me.</p>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.35rem;\">\n    I'm Just Happy This Exists\n  </h3>\n  <p>More than anything, I'm simply grateful this anime exists.</p>\n  <p>We live in a timeline where a Suikoden II anime is actually airing.</p>\n  <p>As a Final Fantasy fan, it's funny to compare this to the FFIX animation project that was announced years ago. It seemed like it had a much larger budget and much bigger ambitions, yet we still haven't seen much come from it.</p>\n  <p>Meanwhile, Suikoden quietly moved forward and delivered an actual product.</p>\n  <p>And honestly?</p>\n  <p>I'm glad I'm still around to watch it.</p>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.35rem;\">\n    Looking Ahead\n  </h3>\n  <p>At first, I assumed the anime wouldn't attempt to cover the entire game.</p>\n  <p>Now, after seeing the first episode, I'm starting to think they actually might.</p>\n  <p>The question is whether they'll do it in one season, two seasons, or even three.</p>\n  <p>My rough prediction would be:</p>\n  <ul style=\"margin: 0.75rem 0 1.25rem 0; padding-left: 1.5rem; color: var(--text-secondary); line-height: 1.7;\">\n    <li><strong>Season 1:</strong> Up to the acquisition of Dunan Castle.</li>\n    <li><strong>Season 2:</strong> Building and defending the new alliance, recruiting allies, and navigating the political struggles.</li>\n    <li><strong>Season 3:</strong> The escalation of the war, the major tragedies, and the conclusion of Riou and Jowy's story.</li>\n  </ul>\n  <p>Whether that's accurate or not, I have no idea. I haven't looked at any production announcements or press releases.</p>\n  <p>But from a storytelling perspective, two to three seasons feels like the ideal format.</p>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.35rem;\">\n    Final Thoughts\n  </h3>\n  <p>Overall, I really enjoyed the first episode.</p>\n  <p>I liked the storytelling structure. I liked the pacing. I liked most of the new additions. I liked the character changes. And I appreciate that the creative team seems willing to reinterpret parts of the game instead of treating the anime as a scene-by-scene recreation.</p>\n  <p>Most importantly, it still feels like Suikoden II.</p>\n  <p>That's really all I wanted.</p>\n  <p>So yeah, I'm ready for Episode 2. Let's see where this journey goes.</p>\n</div>",
    "wordCount": 1045,
    "readingTime": "5 min read"
  },
  {
    "id": "tag:denoffao.me,2026:post-project-kyaro-log-10-01-2026",
    "slug": "2026-project-kyaro-log-10-01-2026",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "10/1/26 — Project Kyaro Log Entry",
    "published": "2026-10-01T09:53:00.000Z",
    "updated": "2026-10-01T09:55:00.000Z",
    "year": 2026,
    "dateFormatted": "Oct 1, 2026",
    "categories": [
      "Project Kyaro",
      "Suikoden",
      "Suikoden 2",
      "Mods"
    ],
    "excerpt": "Alright, okay. Let me get this off my chest. I'm mostly writing this down as a way to log something that happened in the past regarding Project Kyaro. Looking back at how the early Special K versions were built and how criticism became fuel...",
    "thumbnail": "assets/blog/project-kyaro-log-10-01-2026.png",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n  <div class=\"separator\" style=\"clear: both; text-align: center; margin: 0 0 2rem 0;\">\n    <a href=\"assets/blog/project-kyaro-log-10-01-2026.png\" target=\"_blank\" rel=\"noopener noreferrer\">\n      <img src=\"assets/blog/project-kyaro-log-10-01-2026.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/project-kyaro-log-10-01-2026.png', 'Project Kyaro Suite — Log Entry (10/1/26)'); return false;\" alt=\"Project Kyaro Suite Banner\" style=\"max-width: 100%; border: 2px solid var(--accent-cyan, #38bdf8); border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.6);\" />\n    </a>\n  </div>\n\n  <p class=\"lead-paragraph\" style=\"font-size: 1.15rem; line-height: 1.7; color: var(--text-off-white); margin-bottom: 1.25rem;\">\n    Alright, okay. Let me get this off my chest.\n  </p>\n\n  <p>\n    I'm mostly writing this down as a way to log something that happened in the past regarding <strong>Project Kyaro</strong>. I think it's been over a year now since I watched a video from a fairly popular content creator criticizing the project.\n  </p>\n\n  <p>\n    To be clear, it doesn't really bother me anymore. Looking back, I actually understand a lot of the criticism. What many people didn't understand at the time, though, was how the project was being made and the limitations I was working with.\n  </p>\n\n  <p>\n    Back then, Project Kyaro wasn't a BepInEx plugin yet. I was using Special K, which was far from the ideal setup for retexturing the game. Unlike today, I didn't have direct access to all the sprite assets. I had to capture them as they appeared during gameplay.\n  </p>\n\n  <p>\n    That meant rushing through both games, trying to encounter and capture as many sprites as possible. If I missed a sprite in a specific scene, there was a good chance I wouldn't see it again for quite some time. Special K worked through a texture hashing system, so I couldn't simply extract assets from the game files, upscale them, and put them back. I needed the texture hashes and the captured textures themselves before I could even begin processing them.\n  </p>\n\n  <p>\n    So when people looked at those early versions and said the mod didn't look great, honestly, that was a fair criticism. The early versions weren't polished. But at the same time, I was still in Phase 1. The game had only been out for a matter of weeks, and I think some people expected a single person to somehow finish and polish everything immediately.\n  </p>\n\n  <p>\n    That was never going to be realistic.\n  </p>\n\n  <p>\n    My goal at the time wasn't perfection. My goal was coverage. I needed to get as many sprites processed as possible so I could eventually come back and refine them. I wasn't dealing with one game. I was dealing with Suikoden I and Suikoden II, both of which required a huge amount of work.\n  </p>\n\n  <p>\n    I'd be lying if I said that video didn't feel like a gut punch. It did.\n  </p>\n\n  <p>\n    But looking at Project Kyaro today and comparing it to where it started, I realize that experience became fuel. One of my biggest personality flaws, or strengths depending on how you look at it, is that criticism, disdain, and sometimes even outright hate can motivate me to push harder. Part of me looked at that criticism and thought, <em>\"You know what? Watch me.\"</em>\n  </p>\n\n  <p>\n    In a strange way, it helped push the project further than it might have gone otherwise.\n  </p>\n\n  <p>\n    That said, I don't think it's healthy to live entirely on spite. Looking back now, I can acknowledge that the criticism hurt while also recognizing that it ultimately helped me grow both the project and my skills.\n  </p>\n\n  <p>\n    And honestly, I'm proud of where Project Kyaro stands today compared to where it began.\n  </p>\n\n  <p>\n    I guess the lesson is that sometimes you can take something painful, something discouraging, and turn it into something positive. It doesn't erase the sting, but it gives that experience a purpose.\n  </p>\n\n  <p>\n    Anyway, this is really just a log entry.\n  </p>\n\n  <p>Yeah, it hurt.</p>\n  <p>But here we are.</p>\n  <p>We're good.</p>\n\n  <div style=\"margin-top: 2rem; padding-top: 1rem; border-top: 1px solid rgba(56, 189, 248, 0.2); font-size: 0.85rem; color: var(--text-muted); display: flex; flex-wrap: wrap; gap: 1rem;\">\n    <span><strong>Added on:</strong> 01 October 2026 9:53AM</span>\n    <span>&bull;</span>\n    <span><strong>Edited on:</strong> 01 October 2026 9:55AM</span>\n    <span>&bull;</span>\n    <span><strong>Written by:</strong> <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/users/71883233\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan);\">faospark</a></span>\n  </div>\n</div>",
    "wordCount": 418,
    "readingTime": "2 min read"
  },
  {
    "id": "tag:denoffao.me,2026:post-new-mod-features-suikoden-hd-remaster",
    "slug": "2026-new-mod-features-for-suikoden-hd-remaster",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "New Mod Features for Suikoden HD Remaster",
    "published": "2026-09-19T10:00:00.000Z",
    "updated": "2026-09-19T10:00:00.000Z",
    "year": 2026,
    "dateFormatted": "Sep 19, 2026",
    "categories": [
      "Project Kyaro",
      "Suikoden",
      "Suikoden 2",
      "Mods",
      "HD Remaster"
    ],
    "excerpt": "For your consideration to use on your next playthrough for Steam players who mod the HD Remaster — Project Kyaro Version 2026.09.15 was updated! Featuring Suikoden II battle position adjustments, configurable character weapon range overrides, and save slot party portraits...",
    "thumbnail": "assets/blog/suikoden-hd-remaster-new-mod-features-09-15-2026.webp",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n  <p class=\"lead-paragraph\" style=\"font-size: 1.15rem; line-height: 1.7; color: var(--text-off-white); margin-bottom: 1.5rem;\">\n    For your consideration to use on your next playthrough for Steam players who mod the HD Remaster &mdash; <strong>Project Kyaro Version 2026.09.15</strong> was updated!\n  </p>\n\n  <div class=\"separator\" style=\"clear: both; text-align: center; margin: 1.5rem 0 2rem 0;\">\n    <a href=\"assets/blog/suikoden-hd-remaster-new-mod-features-09-15-2026.webp\" target=\"_blank\" rel=\"noopener noreferrer\">\n      <img src=\"assets/blog/suikoden-hd-remaster-new-mod-features-09-15-2026.webp\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/suikoden-hd-remaster-new-mod-features-09-15-2026.webp', 'New Mod Features for Suikoden HD Remaster — Project Kyaro 2026.09.15'); return false;\" alt=\"New Mod Features for Suikoden HD Remaster — Battle Formation Spacing, Short to Medium Range Heroes, Save Portraits\" style=\"max-width: 100%; border: 2px solid var(--accent-cyan, #38bdf8); border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.6);\" />\n    </a>\n    <div style=\"font-size: 0.85rem; color: var(--text-muted); margin-top: 0.65rem; font-style: italic;\">\n      Project Kyaro 2026.09.15 &bull; Battle Formation Spacing (Vanilla, Wide, Widest), Short-to-Medium Range Hero Overrides, and Save Slot Party Portraits.\n    </div>\n  </div>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 1.75rem 0 1rem 0; font-size: 1.25rem; display: flex; align-items: center; gap: 0.5rem;\">\n    <span>✨</span> Highlights\n  </h3>\n  <ul style=\"margin: 0 0 1.75rem 0; padding-left: 1.5rem; color: var(--text-secondary); line-height: 1.8; font-size: 1rem;\">\n    <li><strong>Added Suikoden II battle position adjustments options</strong> &mdash; Configurable battle formation spacing presets (<em>Vanilla</em>, <em>Wide</em>, and <em>Widest</em>).</li>\n    <li><strong>Added Configurable Select character weapon range overrides</strong> &mdash; Option to adjust select Short-range heroes to Medium range (such as Riou, Gantetsu, Kasumi, Luc, Viki, and Badeaux).</li>\n    <li><strong>Save slot party portraits for Suikoden I &amp; II</strong> &mdash; Displays active party member mini-portraits directly inside the save and load menu slots for both games.</li>\n    <li><strong>Key fixes and optimizations.</strong></li>\n  </ul>\n\n  <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 1.25rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;\">\n    <div>\n      <strong style=\"color: #fff; display: block; margin-bottom: 0.25rem;\">Download The PROJECT KYARO Suite</strong>\n      <span style=\"color: var(--text-muted); font-size: 0.9rem;\">Available on Nexus Mods for Suikoden I &amp; II HD Remaster (PC)</span>\n    </div>\n    <div style=\"display: flex; gap: 0.75rem; flex-wrap: wrap;\">\n      <a href=\"project-kyaro-pc.html\" class=\"btn btn-secondary btn-sm\">PC Remaster Guide &rarr;</a>\n      <a href=\"https://www.nexusmods.com/suikoden1and2hdremaster/mods/6\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-primary btn-sm\">Download on Nexus Mods &rarr;</a>\n    </div>\n  </div>\n</div>",
    "wordCount": 145,
    "readingTime": "1 min read"
  },
  {
    "id": "tag:denoffao.me,2026:post-suikoden-2-hd-alternative-world-map",
    "slug": "2026-an-alternative-world-map-of-suikoden-2-hd-remaster",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "An Alternative World Map of Suikoden 2 HD Remaster [Found in the Game Files]",
    "published": "2026-01-12T08:57:23.738Z",
    "updated": "2026-01-12T08:57:23.738Z",
    "year": 2026,
    "dateFormatted": "Jan 12, 2026",
    "categories": [
      "Suikoden 2",
      "Mods",
      "HD Remaster",
      "Datamining"
    ],
    "excerpt": "Buried within the game files of Suikoden I & II HD Remaster lies an unused set of assets that, when assembled, form a panoramic widescreen version of the Dunan world map, accompanied by cloud fog-of-war layers and Sindar glyphs...",
    "thumbnail": "assets/blog/suikoden-2-hd-alternative-map-comparison.webp",
    "imageCount": 2,
    "commentCount": 8,
    "comments": [
      {
        "author": "buerviper",
        "published": "2026-01-12T09:07:28.391Z",
        "dateFormatted": "Jan 12, 2026",
        "text": "Can you maybe share the widescreen version of the map?"
      },
      {
        "author": "faospark",
        "published": "2026-01-12T09:10:52.950Z",
        "dateFormatted": "Jan 12, 2026",
        "text": "Hope you can see it from here: <a href=\"assets/blog/suikoden-2-hd-widescreen-world-map-unused.webp\" target=\"_blank\" rel=\"noopener noreferrer\">View Full Assembled Widescreen Map</a>"
      },
      {
        "author": "buerviper",
        "published": "2026-01-12T09:15:10.000Z",
        "dateFormatted": "Jan 12, 2026",
        "text": "ah wait, why did you upload a screenshot and not the actual image?"
      },
      {
        "author": "faospark",
        "published": "2026-01-12T09:20:45.000Z",
        "dateFormatted": "Jan 12, 2026",
        "text": "yeah just a screenshot for now cause i thought you just want to see the preview. I plan to dump them soon. It will be a raw asset on my mod which will come out very soon."
      },
      {
        "author": "buerviper",
        "published": "2026-01-12T09:22:15.000Z",
        "dateFormatted": "Jan 12, 2026",
        "text": "Thanks!"
      },
      {
        "author": "FranciscoRelanoPena",
        "published": "2026-01-12T11:45:00.000Z",
        "dateFormatted": "Jan 12, 2026",
        "text": "To people with knowledge of Japanese, what does it say to the left of Tinto?"
      },
      {
        "author": "buerviper",
        "published": "2026-01-12T12:05:00.000Z",
        "dateFormatted": "Jan 12, 2026",
        "text": "It says GULASULANDU (Grassland). It's not Japanese, it is a \"Sindar alphabet\", but every character is simply exchanged by another from the Latin alphabet."
      },
      {
        "author": "loldrums",
        "published": "2026-01-12T14:30:00.000Z",
        "dateFormatted": "Jan 12, 2026",
        "text": "Awesome! Share this with the folks on Suikosource, they'll love it."
      }
    ],
    "content": "<div class=\"blog-post-rich-content\">\n  <p class=\"lead-paragraph\" style=\"font-size: 1.15rem; line-height: 1.7; color: var(--text-off-white); margin-bottom: 1.5rem;\">\n    I had planned to share this a few months back, but it slipped my mind. Since it’s going to be part of one of my upcoming modification projects anyway, I figured I might as well share it now with the Suikoden community!\n  </p>\n\n  <div class=\"separator\" style=\"clear: both; text-align: center; margin: 2rem 0 2.5rem 0;\">\n    <a href=\"assets/blog/suikoden-2-hd-alternative-map-comparison.webp\" target=\"_blank\" rel=\"noopener noreferrer\">\n      <img src=\"assets/blog/suikoden-2-hd-alternative-map-comparison.webp\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/suikoden-2-hd-alternative-map-comparison.webp', 'Vanilla 4:3 Map vs Unused Widescreen Game Asset with Viki Teleport UI'); return false;\" alt=\"Comparison of Vanilla Map vs Unused Game Files Map in Suikoden 2 HD Remaster\" style=\"max-width: 100%; border: 2px solid var(--accent-cyan); border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.6);\" />\n    </a>\n    <div style=\"font-size: 0.85rem; color: var(--text-muted); margin-top: 0.65rem; font-style: italic;\">\n      Left: Vanilla release map (4:3 aspect with wood border) &bull; Right: Unused widescreen asset discovered in the game archives, mocked up in Viki's teleport menu.\n    </div>\n  </div>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.35rem; display: flex; align-items: center; gap: 0.5rem;\">\n    <span>🗺️</span> Uncovering the Hidden Widescreen Dunan Map\n  </h3>\n\n  <p>\n    For the commercial release of <em>Suikoden I &amp; II HD Remaster: Gate Rune and Dunan Unification Wars</em>, players received the familiar parchment world map of Dunan that we all know from the classic PSX title, prominently featured when consulting Templeton or requesting teleportation from Viki.\n  </p>\n  <p>\n    However, buried deep inside the game data files is an intriguing, completely unused set of visual assets. When extracted and reassembled, these disparate components form a much larger, panoramic <strong>widescreen (16:9) edition of the Dunan map</strong>.\n  </p>\n\n  <div class=\"separator\" style=\"clear: both; text-align: center; margin: 2rem 0 2.5rem 0;\">\n    <a href=\"assets/blog/suikoden-2-hd-widescreen-world-map-unused.webp\" target=\"_blank\" rel=\"noopener noreferrer\">\n      <img src=\"assets/blog/suikoden-2-hd-widescreen-world-map-unused.webp\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/suikoden-2-hd-widescreen-world-map-unused.webp', 'Assembled Unused Widescreen Dunan World Map'); return false;\" alt=\"Unused Widescreen World Map Assembled from Suikoden 2 HD Files\" style=\"max-width: 100%; border: 2px solid #38bdf8; border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,0.6);\" />\n    </a>\n    <div style=\"font-size: 0.85rem; color: var(--text-muted); margin-top: 0.65rem; font-style: italic;\">\n      The complete, uncropped widescreen world map reconstructed from raw game file assets, featuring extended coastal topography, mountains, and Sindar runic inscriptions.\n    </div>\n  </div>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.35rem; display: flex; align-items: center; gap: 0.5rem;\">\n    <span>☁️</span> The Cloud \"Fog-of-War\" System Hypothesis\n  </h3>\n\n  <p>\n    Alongside the panoramic map texture, the archive contains dedicated <strong>cloud overlay layers</strong> specifically rendered to obscure distinct geographic territories of the continent.\n  </p>\n\n  <blockquote style=\"margin: 1.5rem 0; padding: 1rem 1.25rem; background: rgba(56, 189, 248, 0.08); border-left: 4px solid var(--accent-cyan); border-radius: 4px;\">\n    <strong>Development Hypothesis:</strong> The developers may have prototyped or planned an active \"Fog of War\" dynamic map feature, where unexplored kingdoms and hostile regions would remain shrouded beneath decorative parchment clouds until the hero party physically visited or liberated those territories.\n  </blockquote>\n\n  <p>\n    While Konami ultimately shipped the remaster with the static, classic map format, the existence of these sliced cloud sprites indicates that interactive map unveiling was either tested or shelved during remaster development.\n  </p>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.35rem; display: flex; align-items: center; gap: 0.5rem;\">\n    <span>📜</span> Cartography &amp; Lore: Deciphering the Sindar Script\n  </h3>\n\n  <p>\n    One of the most fascinating details in this expanded artwork is located along the western border, just past the mountainous Tinto territory. Several enigmatic glyphs are inked directly into the parchment. While they might initially look like Japanese kana or Norse runes at first glance, community linguists quickly deciphered them:\n  </p>\n\n  <div style=\"background: rgba(13, 23, 40, 0.85); border: 1px solid #334a71; border-radius: 6px; padding: 1.25rem; margin: 1.5rem 0;\">\n    <div style=\"font-weight: 700; color: #38bdf8; margin-bottom: 0.5rem; font-family: monospace; font-size: 1rem;\">\n      &bull; Sindar Cipher: G-U-L-A-S-U-L-A-N-D-U\n    </div>\n    <p style=\"margin: 0; color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;\">\n      In Suikoden lore, the ancient <strong>Sindar Alphabet</strong> uses distinct symbols that directly substitute for the Latin alphabet. Phonetically transcribed into Japanese katakana romaji, it reads <strong>\"Gulasulandu\"</strong> &mdash; literally <strong>Grassland</strong> (グラスランド), referencing the great Grassland plains west of Dunan where the events of <em>Suikoden III</em> take place!\n    </p>\n  </div>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.35rem; display: flex; align-items: center; gap: 0.5rem;\">\n    <span>⚡</span> Modding Applications &amp; What's Next\n  </h3>\n\n  <p>\n    At the very least, this restored and assembled map makes for a gorgeous, authentic widescreen alternative background for Viki’s teleportation menu, custom launchers, or high-definition wallpaper packages.\n  </p>\n  <p>\n    And this is only scratching the surface &mdash; there is plenty more tucked away in the HD Remaster game files that I will be sharing and packaging into raw mod assets in future releases. Stay tuned!\n  </p>\n</div>",
    "wordCount": 455,
    "readingTime": "3 min read"
  },
  {
    "id": "tag:denoffao.me,2022:post-ffix-60fps-gameplay-via-memoria",
    "slug": "2022-final-fantasy-ix-60fps-gameplay-via-memoria",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Final Fantasy IX 60fps Gameplay via Memoria",
    "published": "2022-09-11T10:00:00.000Z",
    "updated": "2022-09-11T10:00:00.000Z",
    "year": 2022,
    "dateFormatted": "Sep 11, 2022",
    "categories": [
      "Final Fantasy IX",
      "Memoria",
      "Mods",
      "60FPS"
    ],
    "excerpt": "Looking back at the first iteration of 60fps gameplay for Final Fantasy IX via the Memoria Engine, accomplished just a short time after Final Fantasy VII achieved 60fps. Tirlititi really did a great job on this milestone...",
    "thumbnail": "assets/blog/ffix-60fps-memoria-test.webp",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "content": "<div class=\"blog-post-rich-content\">\n  <p class=\"lead-paragraph\" style=\"font-size: 1.15rem; line-height: 1.7; color: var(--text-off-white); margin-bottom: 1.25rem;\">\n    This was the first iteration of <strong>60fps gameplay for the Memoria Engine</strong> in <em>Final Fantasy IX</em>, accomplished just a short time after <em>Final Fantasy VII</em> achieved its own 60fps breakthrough.\n  </p>\n\n  <p>\n    <strong>Tirlititi</strong> really did a great job on this. And for the record, some communities could have given him a boost and proper recognition for the accomplishment at the time, but unfortunately, that did not come.\n  </p>\n\n  <div class=\"separator\" style=\"clear: both; text-align: center; margin: 1.75rem 0 2rem 0;\">\n    <div style=\"background: rgba(13, 23, 40, 0.9); border: 2px solid var(--accent-cyan, #38bdf8); border-radius: 8px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,0.6); max-width: 760px; margin: 0 auto;\">\n      <video controls preload=\"metadata\" poster=\"assets/blog/ffix-60fps-memoria-test.webp\" style=\"width: 100%; display: block; max-height: 440px; background: #000;\">\n        <source src=\"https://v.redd.it/379l870g90n91/DASH_720.mp4\" type=\"video/mp4\" />\n        Your browser does not support HTML5 video. <a href=\"https://www.reddit.com/r/FinalFantasyIX/comments/xbfbx7/final_fantasy_ix_60fps_game_play_via_memoria/\" target=\"_blank\" rel=\"noopener noreferrer\">Watch the original 60fps test video on Reddit</a>.\n      </video>\n      <div style=\"padding: 0.75rem 1rem; font-size: 0.85rem; color: var(--text-muted); border-top: 1px solid rgba(56, 189, 248, 0.2); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;\">\n        <span>Final Fantasy IX &bull; First 60fps Gameplay Test via Memoria Engine (Sep 11, 2022)</span>\n        <a href=\"https://www.reddit.com/r/FinalFantasyIX/comments/xbfbx7/final_fantasy_ix_60fps_game_play_via_memoria/\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); font-weight: 600; text-decoration: none;\">View on r/FinalFantasyIX &rarr;</a>\n      </div>\n    </div>\n  </div>\n\n  <h3 style=\"color: var(--accent-cyan); margin: 2rem 0 1rem 0; font-size: 1.25rem; border-bottom: 1px solid rgba(56, 189, 248, 0.2); padding-bottom: 0.5rem;\">\n    Original Post Note (September 11, 2022)\n  </h3>\n\n  <blockquote style=\"margin: 1.25rem 0; padding: 1.15rem 1.35rem; background: rgba(56, 189, 248, 0.08); border-left: 4px solid var(--accent-cyan, #38bdf8); border-radius: 4px; color: var(--text-secondary); line-height: 1.75;\">\n    Just in case you missed it guys, it is possible now to play the Steam version of FFIX at 60fps. Sharing this test run of the feature, which is actually a lot better on hardware than here.<br /><br />\n    Many thanks to <strong>Iamgoofball</strong> and <strong>Tirlititi</strong>, <strong>Albeoris</strong>, and other contributors to Memoria. You can download the latest version of Memoria here and try it yourself:\n    <a href=\"https://github.com/Albeoris/Memoria/releases\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"color: var(--accent-cyan); word-break: break-all;\">https://github.com/Albeoris/Memoria/releases</a>\n  </blockquote>\n\n  <div style=\"background: rgba(13, 23, 40, 0.75); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 8px; padding: 1.25rem; margin-top: 1.75rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;\">\n    <div>\n      <strong style=\"color: #fff; display: block; margin-bottom: 0.25rem;\">Archived Community Showcase</strong>\n      <span style=\"color: var(--text-muted); font-size: 0.9rem;\">Originally shared on r/FinalFantasyIX &bull; September 11, 2022</span>\n    </div>\n    <div style=\"display: flex; gap: 0.75rem; flex-wrap: wrap;\">\n      <a href=\"https://github.com/Albeoris/Memoria/releases\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-secondary btn-sm\">Memoria Releases &rarr;</a>\n      <a href=\"https://www.reddit.com/r/FinalFantasyIX/comments/xbfbx7/final_fantasy_ix_60fps_game_play_via_memoria/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"btn btn-primary btn-sm\">Original Reddit Post &rarr;</a>\n    </div>\n  </div>\n</div>",
    "wordCount": 215,
    "readingTime": "1 min read"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-558821399661055262",
    "slug": "2021-project-kyaro-055262",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Project Kyaro",
    "published": "2021-04-30T13:34:00.004Z",
    "updated": "2021-04-30T13:34:52.655Z",
    "year": 2021,
    "dateFormatted": "Apr 30, 2021",
    "categories": [
      "suikoden 2",
      "Mods"
    ],
    "excerpt": "Project Kyaro An enhanced visual experience of Suikoden 2 by combining the xBR filtering and texture replacement capability of Beetle PSX HW on Retroarch . This is a just a small weekend project inspired the upscale proj...",
    "thumbnail": "assets/blog/retroarch%202021-04-30%2020-56-53.webp",
    "imageCount": 4,
    "commentCount": 0,
    "comments": [],
    "wordCount": 270,
    "readingTime": "2 min read",
    "content": "<p> <span style=\"font-size: 28pt;\">Project Kyaro</span></p><p class=\"MsoNormal\">\n</p><div class=\"separator\" style=\"clear: both; text-align: center;\"><a href=\"assets/blog/retroarch%202021-04-30%2020-56-53.webp\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" data-original-height=\"720\" data-original-width=\"1280\" height=\"180\" src=\"assets/blog/retroarch%202021-04-30%2020-56-53.webp\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/retroarch%202021-04-30%2020-56-53.webp', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a></div><br />An enhanced visual\nexperience of Suikoden 2 by combining the xBR filtering and texture replacement\ncapability of <b>Beetle PSX HW </b>on <b>Retroarch</b>. This is a just a small\nweekend project inspired the upscale project of chrono cross. The main goal is\nbe able to play the game with less pixels to achieve that HDish/RemasteredISH\nlook so if like your pixels you might to skip on this one.<div><div class=\"separator\" style=\"clear: both; text-align: center;\"><iframe allowfullscreen=\"\" class=\"BLOG_video_class\" height=\"358\" src=\"https://www.youtube.com/embed/BCG7sUKUmW0\" width=\"699\" youtube-src-id=\"BCG7sUKUmW0\"></iframe></div><br />  <br />\n<br />\nRequirements:<br />\nVULKAN Renderer Support.<br />\nDevice that has pretty decent hardware and gpu<br />\nRetroarch and Beetle PSX HW<br />Optional : ReSHade <br />\n<br />\nFeatures:<div class=\"separator\" style=\"clear: both; text-align: center;\"><a href=\"assets/blog/Screenshot_157.webp\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" data-original-height=\"653\" data-original-width=\"1058\" height=\"248\" src=\"assets/blog/Screenshot_157.webp\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/Screenshot_157.webp', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"400\" /></a></div><br /> <br />\nUpscaled Character portraits<span ><br />\n</span>Upscaled BG of certain views in the game<br />\nTypeface/Font replacement  <br />\nRune/s Texture replacement <br />\nxbr filtering on All sprites <o:p></o:p><p></p>\n\n<p class=\"MsoNormal\">Version: Alpha<br />\n<br />\n<o:p></o:p></p>\n\n<p class=\"MsoNormal\">Instructions: <br />\nInstall RetroArch and Beetle PSX HW <o:p></o:p></p>\n\n<p class=\"MsoNormal\"><a href=\"https://youtu.be/GVOnX9l8OoM\"></a></p><div class=\"separator\" style=\"clear: both; text-align: center;\"><a href=\"https://youtu.be/GVOnX9l8OoM\"><iframe allowfullscreen=\"\" class=\"BLOG_video_class\" height=\"312\" src=\"https://www.youtube.com/embed/GVOnX9l8OoM\" width=\"649\" youtube-src-id=\"GVOnX9l8OoM\"></iframe></a></div><a href=\"https://youtu.be/GVOnX9l8OoM\"><br />https://youtu.be/GVOnX9l8OoM</a><br />\n<br />\nRecommended Folder Structure . <p></p><p class=\"MsoNormal\">Wherever you decide to place your main BIN / Iso file , it is recommended that it is contained on its own folder because you need two folders to be present in the same directory. </p><div class=\"separator\" style=\"clear: both; text-align: center;\"><a href=\"assets/blog/Screenshot_156.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"margin-left: 1em; margin-right: 1em;\"><img border=\"0\" data-original-height=\"270\" data-original-width=\"664\" height=\"261\" src=\"assets/blog/Screenshot_156.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/Screenshot_156.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"640\" /></a></div><div class=\"separator\" style=\"clear: both; text-align: left;\"><br /></div><div class=\"separator\" style=\"clear: both; text-align: left;\">Make sure that the filename of your game MATCHES the Filename that is in the Cue file. <br />Create two folders and append -texture-dump and -texture-replacements on their names respectively</div><div class=\"separator\" style=\"clear: both; text-align: left;\">dump the contents texture mod on the texture-replacements folder</div><div class=\"separator\" style=\"clear: both; text-align: left;\"><br /></div><div class=\"separator\" style=\"clear: both; text-align: left;\"><div class=\"separator\" style=\"clear: both; text-align: center;\"><a href=\"assets/blog/retroarch%202021-04-30%2021-20-57.webp\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" data-original-height=\"720\" data-original-width=\"1280\" src=\"assets/blog/retroarch%202021-04-30%2021-20-57.webp\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/retroarch%202021-04-30%2021-20-57.webp', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a></div><br />Configuration : <br />Load the game and press f1 <br />Select Options<br />Make sure the Renderer is <b>VULKAN</b> <br />software frame buffer: OFF</div><div class=\"separator\" style=\"clear: both; text-align: left;\"><b>Internal GPU Resolution : 2x</b> <br /><b>Texture Filtering : xBR</b>  ( preffered  is xBR, SABR is also good. Nearest if you want to keep the Pixels)</div><div class=\"separator\" style=\"clear: both; text-align: left;\"><b>Track textures: ON</b></div><div class=\"separator\" style=\"clear: both; text-align: left;\"><b>Replace Textures: ON</b></div><br />Optional : Reshade<br />install Reshade with vulkan renderer and make sure it runs globally. <br />preferred shader : HDR<p></p><h2 style=\"text-align: center;\"><a href=\"https://www.dropbox.com/s/vwjoznzoasyyuu6/Suikoden%20II%20%28USA%29-texture-replacements.zip?dl=0\" target=\"_blank\"><span >DOWNLOAD HERE</span></a></h2></div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-9023770290646167533",
    "slug": "2019-a-look-back-167533",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "A look Back.",
    "published": "2019-01-03T10:54:00Z",
    "updated": "2019-01-03T10:54:03.856Z",
    "year": 2019,
    "dateFormatted": "Jan 3, 2019",
    "categories": [],
    "excerpt": "the web archive was able to save it I guess it comes to any gamers life that you grow old leave things not because you want to but rather things just happen in life. There will be challenges along the way and there will...",
    "thumbnail": "assets/blog/Screenshot_124.png",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "wordCount": 102,
    "readingTime": "1 min read",
    "content": "<table cellpadding=\"0\" cellspacing=\"0\" class=\"tr-caption-container\" style=\"float: right; margin-left: 1em; text-align: right;\"><tbody>\n<tr><td style=\"text-align: center;\"><a href=\"https://web.archive.org/web/20120409140841/http://pkmcodedepo.net:80/\" style=\"clear: right; margin-bottom: 1em; margin-left: auto; margin-right: auto;\" target=\"_blank\"><img alt=\" Stored Somewhere on the web\" border=\"0\" data-original-height=\"692\" data-original-width=\"1277\" height=\"173\" src=\"assets/blog/Screenshot_124.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/Screenshot_124.png', 'Blog Image'); return false;\" alt=\"Blog Image\" title=\"\" width=\"320\" /></a></td></tr>\n<tr><td class=\"tr-caption\" style=\"text-align: center;\">the web archive was able to save it</td></tr>\n</tbody></table>\nI guess it comes to any gamers life that you grow old leave things not because you want to but rather  things just happen in life. There will be challenges along the way and there will be decisions that you have to make in order for you grow.<br />\n<br />\nPinpoint as to what point I chose to stop is something that i really cant remember. All i knew my interest changes over time and as knowledgeable one is about certain subject matter, <br />\n<br />\nWhen you are young... You have the time in the world.. cherish it"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-4929790522970535778",
    "slug": "2012-whats-happening-to-this-blog-535778",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Whats happening to this Blog?",
    "published": "2012-03-18T11:52:00Z",
    "updated": "2012-03-18T11:52:20.308Z",
    "year": 2012,
    "dateFormatted": "Mar 18, 2012",
    "categories": [],
    "excerpt": "Its been quite a while since I last posted here on my blog, it saddens me that may blog has already lost the last numerical digit of its page rank about a few weeks ago since I last posted about some artworks and my rest...",
    "thumbnail": "assets/blog/Beta_logus_3.png",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "wordCount": 582,
    "readingTime": "3 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/Beta_logus_3.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" height=\"176\" src=\"assets/blog/Beta_logus_3.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/Beta_logus_3.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"200\" /></a></div>\nIts been quite a while since I last posted here on my blog, it saddens me that may blog has already lost the last numerical digit of its page rank about a few weeks ago since I last posted about some artworks and my restored images project, to keep you updated why I did postpone such project is because I had an untimely decision to transition and amplify my other website/project about pokemon and <a href=\"http://pkmcodedepo.net/portal\" target=\"_blank\">action replay codes</a> an truthfully and it was one of the hardest things I've ever done in my life.<br />\n<br />\nit was quite a challenge learning and understanding  new things on php and the language of wordpress, i even wrote a blog entry about it : <a href=\"http://pkmcodedepo.net/portal/2012/03/not-an-easy-task-transiontioning-to-a-cms-and-the-human-aspect-life/\" target=\"_blank\">not-an-easy-task-transitioning-to-a-cms-and-the-human-aspect-life</a>. I aint perfect you know and you can read the rest of my entry. as to the purpose why im writing this entry. I was actually surprised that there are more Page views and visits to this blog after loosing the page rank and moreover I did not know that there is a blogspot.au and blogspot.uk.  not only when i saw the referring urls to my other site. btw I were 2 main developers of that site but mainly since im the designer I was given the task.<br />\n<br />\nNow Im realizing the power of google panda most especially after its latest update. and just so you know just in case you were born yesterday.  the blogspot domain is actually owned by google and therefore its highly likely that any type of of experiments pertaining to updates on search engine optimization is first tested here than anywhere else. going back to the google panda update, it was interesting that most people cited the new feature of google search where in if you key in a set terms on the search and what will the search results give you are snippets of the content of the site instead of the usual meta tag description that site owners usually use. and i find it interestingly dumb why the hell on earth they wrote it.<br />\n<br />\nquite harsh words right? but then this feature is actually not new at all . since yahoo,bing and google partnered and launched <a href=\"assets/blog/00000000000037363F000000_22.png\" target=\"_blank\" rel=\"noopener noreferrer\">http://schema.org/</a> . if you have followed that particular data specification earlier like about 8 months ago your site have already garnered quite a handful of page visits cause it will make your site more visible to the search engines . in fact i think i posted something about on <a href=\"http://projectpokemon.org/forums/group.php?do=discuss&amp;discussionid=223\" target=\"_blank\">pp</a>. This particular type of update is not actually an update at but rather the writers, authors and BPOs (more likely bpo employees that were paid by the author to write for them) told that<b> its time for the noobs to know about this</b>. and mind you not all websites are managed and handled by their authors and owners (just like the what website actually do about a decade ago).<br />\n<br />\nanyway enough of the blabbering what i will tell you is that this blog will continue on. I just realized that 90% of the avarage 800+ page views of this blog actually comes searches and im not bragging about this blog' search visibility but rather its refferal power. if you have somthing you want me to talk about or promote just pm me. alexa recognizes the link from this site so dont hate. after contemplating some hours and watching a whole pile of naruto videos, its official this blog will move forward for the years to come </div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-5548211711117004666",
    "slug": "2012-pokemon-golurk-the-pokemon-with-rocket-boosters-004666",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Pokemon : Golurk the pokemon with rocket boosters",
    "published": "2012-02-03T08:18:00Z",
    "updated": "2012-02-03T08:18:40.833Z",
    "year": 2012,
    "dateFormatted": "Feb 3, 2012",
    "categories": [],
    "excerpt": "Golurk the flying ground pokemon of generation V. Golurk is one of the first pokemon to be not designed or created by a japanese animator but instead he was from the creative hands of James Turner , a British Graphics de...",
    "thumbnail": "assets/blog/dragonstore_golurk.png",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "wordCount": 276,
    "readingTime": "2 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/dragonstore_golurk.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" height=\"262\" src=\"assets/blog/dragonstore_golurk.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/dragonstore_golurk.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"400\" /></a></div>\nGolurk the flying ground pokemon of generation V. Golurk is one of the first pokemon to be not designed or created by a japanese animator but instead  he was from the creative hands of <a href=\"http://bulbapedia.bulbagarden.net/wiki/James_Turner\" target=\"_blank\">James Turner</a>, a British Graphics desinger. The Vullabby and Vanillite evolution lines were also created by the same designer.  I was a little apprehensive when about some time last year when I looked on the Data of pokemon Black and White. Golurk has fly on his data, so I was thinking is this an error just like how the forgot to color Milotic's antenna on pokemon Platinum?. How is a Pokemon that looks like a Golem fly? Golurk is ground/ghost type btw. But after watching the Pokemon movie ,whose titles are like a tongue twister,  blew me away. all of a sudden I became a fan of this Pokemon. Golurk is believed to be reminiscent of the Mecha's of the Japanese Anime's like Mazinger Z, where any limbs of the robot can become a rocket booster or weapons. Golurk has a Crack on his chest and that brown patch there is believed by fans to resemble as a band aid .  I have to admit that I cant covert flames to vector graphics but either I still made this one based from the fight scene with reshiram/zekrom in the movie. In the games if you guys want to replace  an hm slave for fly you better use golurk as it has a very high stats on Attack. This monstrus creature literally became one of my favorites overnight and is youre not a fan I highly suggest you give it  second look</div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-7458053609393289360",
    "slug": "2012-pokemon-the-calm-and-the-chaos-gyarados-and-miloti-289360",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Pokemon: the Calm and The Chaos, Gyarados and Milotic",
    "published": "2012-02-01T03:21:00Z",
    "updated": "2012-02-01T05:46:29.802Z",
    "year": 2012,
    "dateFormatted": "Feb 1, 2012",
    "categories": [
      "Pokemon",
      "artwork"
    ],
    "excerpt": "The Chaos that was Gyarados and the Calm that is Milotic The two Cross Generation Counter parts of the Pokemon franchise and practically a must have while playing Pokemon. Gyarados and Milotic is the epitome of Simile an...",
    "thumbnail": "assets/blog/dragonstore_Cal%20And%20Chaos.png",
    "imageCount": 3,
    "commentCount": 0,
    "comments": [],
    "wordCount": 266,
    "readingTime": "2 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<embed flashvars=\"host=picasaweb.google.com&amp;hl=en_US&amp;feat=flashalbum&amp;RGB=0x000000&amp;feed=https%3A%2F%2Fpicasaweb.google.com%2Fdata%2Ffeed%2Fapi%2Fuser%2Ffaoronkenlee%2Falbumid%2F5703845312369031393%3Falt%3Drss%26kind%3Dphoto%26authkey%3DGv1sRgCNrW3f32ipaUSg%26hl%3Den_US\" height=\"400\" pluginspage=\"http://www.macromedia.com/go/getflashplayer\" src=\"https://picasaweb.google.com/s/c/bin/slideshow.swf\" type=\"application/x-shockwave-flash\" width=\"600\"></embed>\n<br />\n<b>The Chaos that was Gyarados and the Calm that is Milotic \n</b><br />\n<a href=\"assets/blog/dragonstore_Cal%20And%20Chaos.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" height=\"210\" src=\"assets/blog/dragonstore_Cal%20And%20Chaos.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/dragonstore_Cal%20And%20Chaos.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a>The two Cross Generation Counter parts of the Pokemon franchise and practically a must have while playing Pokemon. Gyarados and Milotic is the epitome of Simile and Irony of Pokemon as these two has a  lot similarities even though they are opposites in many aspects . Their pre-evolution <b>Magikarp</b>(MagiCrap<- Very truthful) and <b>Feebass</b>(FEEbas<- rather pay someone to have it) are both rather week Pokemon but after evolving them,  you will have probably a main stay member of your team . <br />\n<br />\n<br />\n<br />\nits Easy to Catch Magikarp while It Might take forever in looking for a feebas, <br />\n<br />\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n</div>\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/dragonstore_Gyarados.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"210\" src=\"assets/blog/dragonstore_Gyarados.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/dragonstore_Gyarados.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a></div>\n<a href=\"assets/blog/dragonstore_Milotic.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"210\" src=\"assets/blog/dragonstore_Milotic.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/dragonstore_Milotic.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a><br />\nIt does not take much effort in evolving Magikarp, While you might a encounter predicaments it trying to make feebas evolve. Magikarp is cant learn egg moves while Feebas can, Gyarados and <a href=\"http://bulbapedia.bulbagarden.net/wiki/Milotic_(Pok%C3%A9mon)\" target=\"_blank\">Milotic</a> share the Highest increase in Base stats for non legendary water type pokemon along side with Kingdra, Both look like water dragons but more referred as serpentine creatures. Milotic's design is about elegance while <a href=\"http://bulbapedia.bulbagarden.net/wiki/Gyarados_(Pok%C3%A9mon)\" target=\"_blank\">Gyarados</a> looks creepy angry. Gyarados is more on attack while Milotic is more on defense.  Gyarados' color focal color is Blue while Milotic has a focal color goes with the shades of Pink. Gyarados' face is bigger that any portion on its body while Milotic is rather smaller compares to gyarados head.<br />\n<br />\nMany fans believe that these two are more or less a counterpart of the other . The list of their similarities and opposite traits is probabaly the longest for 2 initially not relate pokemon<br />\n<br />\nyou can click on the pictures and see its full size and download them. I based their poses on their Generation III game sprites (I thinks its for pokemon emerald. ...? not really sure )<br />\n<br />\n<br />\n<br />\n<br />\n<br />\n<br />\n<br />\n<br /></div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-7226872725802811496",
    "slug": "2012-pokemon-victini-manaphy-jirachi-celebi-and-mew-des-811496",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Pokemon: Victini, Manaphy, Jirachi, Celebi and Mew Desktop Background 1280x840 pixels",
    "published": "2012-01-31T05:30:00Z",
    "updated": "2012-02-01T03:26:25.203Z",
    "year": 2012,
    "dateFormatted": "Jan 31, 2012",
    "categories": [
      "Pokemon",
      "artwork"
    ],
    "excerpt": "The Legendary 5: Mew, Celebi, Jirachi, Manaphy and Victini, the small but powerful pokemon of the 5 generations we have. Time out first for me in my vector image restorations of Digimon , today I made some customize-able...",
    "thumbnail": "assets/blog/legendary5_all.png",
    "imageCount": 6,
    "commentCount": 0,
    "comments": [],
    "wordCount": 351,
    "readingTime": "2 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<embed flashvars=\"host=picasaweb.google.com&amp;hl=en_US&amp;feat=flashalbum&amp;RGB=0x000000&amp;feed=https%3A%2F%2Fpicasaweb.google.com%2Fdata%2Ffeed%2Fapi%2Fuser%2Ffaoronkenlee%2Falbumid%2F5703412804056789233%3Falt%3Drss%26kind%3Dphoto%26authkey%3DGv1sRgCIGZsKWv5v_K3AE%26hl%3Den_US\" height=\"400\" pluginspage=\"http://www.macromedia.com/go/getflashplayer\" src=\"https://picasaweb.google.com/s/c/bin/slideshow.swf\" type=\"application/x-shockwave-flash\" width=\"600\"></embed><br />\n<br />\n<b>The Legendary 5: Mew, Celebi, Jirachi, Manaphy and Victini, the small but powerful pokemon of the 5 generations we have.</b><br />\n<br />\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/legendary5_all.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" height=\"208\" src=\"assets/blog/legendary5_all.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/legendary5_all.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a></div>\n<a href=\"assets/blog/legendary5_Mew.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"130\" src=\"assets/blog/legendary5_Mew.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/legendary5_Mew.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"200\" /></a>Time out first for me in my vector image restorations of Digimon , today I made some customize-able desktop backgrounds of Pokemon . I call them the legendary 5 cause at present there is no collective term for them and mainly made it up just for reference on this blog,<br />\n<br />\n<a href=\"assets/blog/legendary5_Celebi.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"130\" src=\"assets/blog/legendary5_Celebi.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/legendary5_Celebi.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"200\" /></a>What about these 5 pokemon,? all them are the<b> smallest legendary pokemon</b> in present in their respective generations. All are at least one time event exclusive pokemon on distribution for the games. All of  them have been featured or made an appearance in a pokemon movie and most important of all is that they are powerful regardless of their very tiny proportion. Every sing generation of pokemon, Nintendo/Gamefreak always offers this kind of feat, they dont have similarities in terms of their design aside from being small but never they share a common theme in terms of the methodology on how to obtain them.<br />\n<br />\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n</div>\n<a href=\"assets/blog/legendary5_Jirachi.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"130\" src=\"assets/blog/legendary5_Jirachi.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/legendary5_Jirachi.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"200\" /></a>There are some level of <b>mystery </b>among all of these 5 which adds to the charm of Pokemon  mew can learn all attacks of each and every single pokemon and is alleged to have all the dna of all pokemon, Celebi can time travel, and Jirachi can grant wishes, An egg of a Manaphy only hatches of warm waters and a legendary pokemon that can bear an offspring called <b>Phione</b>, too bad Phione cant evolve to a Manaphy. Lastly is Victini of which is featured on a film that has 2 very different plot lines and is associated to an item with great power.<br />\n<a href=\"assets/blog/legendary5_victini.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"130\" src=\"assets/blog/legendary5_victini.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/legendary5_victini.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"200\" /></a><a href=\"assets/blog/legendary5_Manaphy.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" height=\"130\" src=\"assets/blog/legendary5_Manaphy.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/legendary5_Manaphy.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"200\" /></a><br />\nThese 5 are rather popular among fans, its is also good to note that all 5 of them are a bit hard to obtain, Jirachi and Manaphy are the only to this date have never been given an in-game location for trainers to catch them. In closing im a big fan of these 5 and I made this images a bit zen in style so that you can customize them  and enjoy!<br />\n<br />\n<br />\n<br /></div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-7730822404461769859",
    "slug": "2012-vector-restored-images-monodramon-of-digimon-seaso-769859",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Vector: Restored Images Monodramon of Digimon Season ?",
    "published": "2012-01-29T11:25:00Z",
    "updated": "2012-01-29T11:25:41.803Z",
    "year": 2012,
    "dateFormatted": "Jan 29, 2012",
    "categories": [
      "digimon",
      "artwork"
    ],
    "excerpt": "Monodramon is the rookie level of CyberDramon , he is the digimon partner of Ryo_Akiyama , though monodramon barely made an appearance in digimon season 2. what many fans assumed at least at the both ken and ryo were on...",
    "thumbnail": "assets/blog/restore%20image_monodramon.png",
    "imageCount": 2,
    "commentCount": 0,
    "comments": [],
    "wordCount": 387,
    "readingTime": "2 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/restore%20image_monodramon.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"320\" src=\"assets/blog/restore%20image_monodramon.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/restore%20image_monodramon.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"212\" /></a></div>\n<b>Monodramon</b> is the rookie level of <a href=\"http://digimon.wikia.com/wiki/Cyberdramon\" target=\"_blank\">CyberDramon</a> , he is the digimon partner of  <a href=\"http://digimon.wikia.com/wiki/Ryo_Akiyama\" target=\"_blank\">Ryo_Akiyama</a>, though monodramon barely made an appearance in digimon season 2. what many fans assumed at least at the both ken and ryo were on the digital world both poses a standard a rookie level digimon, Ryo Akiyama is the King of Cameos on all the digimon series as Ryo is the only character that was able to appear in two main series  of digimon, he was not intended to be a part of the third season of digimon but eventually  since he's character is very much popular to the fans at least at that time, he was included in the roster of digimon tamers in later part of the season, he's also the main character of the many games that digimon. Sadly there is more to Ryo and Monodramon's Ultimate form Cyberdramon mainly because <b>monodramon was never intended to be a part of the main series of digimon</b>, Monodramon however did made a very brief appearance on digimon tamers when cyberdramon de-digivloved when the characters boarded the arc. and it was only that time that the official artwork of Mondramon started to appear in the world wide web . Monodarmon is the complete opposite of Cyberdramon when it comes to personality, monodramon is playful while cyberdramon seem to seek a fight every time. <br />\nAllegedly Ryo and monodramon's partnership made fans  think that they were granted the crest of miracles, since many fans assumed that it is with high probability that  ryo bore the crest since all chosen kids had one, imagine ken and ryo's journey in the digital world without extra boost of power from the crest. the plot in season 2 where wormmon knew where the digi-egg of miracles was to be found and pretty knew much about its power suggest the same idea as above. there are actually a total of 9 Crests that appeared in the first two seasons of digimon and ironically there is a total of 11 digi-eggs  which suggests that the digi-eggs of Miracles and Destiny has their own crest counter<span id=\"goog_717328917\"></span><span id=\"goog_717328918\"></span><a href=\"assets/blog/00000000000037363F000000_22.png\" target=\"_blank\" rel=\"noopener noreferrer\"></a>parts     <br />\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"http://cdn.bulbagarden.net/media/upload/thumb/a/a6/634Zweilous.png/180px-634Zweilous.png\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" src=\"http://cdn.bulbagarden.net/media/upload/thumb/a/a6/634Zweilous.png/180px-634Zweilous.png\" class=\"blog-embedded-img\" loading=\"lazy\" alt=\"Blog Image\" /></a></div>\nI cant think of any pokemon that can somewhat resemble Cyberdramon and Monadramon from Generations 1 to 4 of pokemon however <a href=\"http://bulbapedia.bulbagarden.net/wiki/Zweilous_%28Pok%C3%A9mon%29\" target=\"_blank\">Zweilous</a> of generation V can make the cut for my eye</div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-3145383213130690541",
    "slug": "2012-vector-restored-images-wormmon-of-digimon-season-2-690541",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Vector: Restored Images Wormmon of Digimon Season 2",
    "published": "2012-01-29T10:01:00Z",
    "updated": "2012-01-29T11:27:55.466Z",
    "year": 2012,
    "dateFormatted": "Jan 29, 2012",
    "categories": [
      "digimon",
      "artwork"
    ],
    "excerpt": "still please bear with me for this digimon posts next is wormmon a virus type digimon, he first appeared in season 02 as the partner of the evil \" Ken Ichijouji \".. the main plot of this digimon before the time that the...",
    "thumbnail": "assets/blog/restore%20image_wormmon.png",
    "imageCount": 2,
    "commentCount": 0,
    "comments": [],
    "wordCount": 201,
    "readingTime": "2 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/restore%20image_wormmon.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" height=\"185\" src=\"assets/blog/restore%20image_wormmon.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/restore%20image_wormmon.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a></div>\nstill please bear with me for this digimon posts next is wormmon a virus type digimon, he first appeared in season 02 as the partner of the evil \"<a href=\"http://digimon.wikia.com/wiki/Ken_Ichijouji\" target=\"_blank\">Ken Ichijouji</a>\".. the main plot of this digimon before the time that the <b>chosen children of season 1</b> arrived, there were actually 2 chosen children that came before them and that is ken and <a href=\"http://digimon.wikia.com/wiki/Ryo_Akiyama\" target=\"_blank\">ryo</a>. ken and wormmon were partners while ryo had cyberdramon(ultimate digimon). if my memory serves me right ken and wormmon were the bearers of the <b>crest of kindness</b> and ryo and cyberdramon had their own crest (i will discuss this on my next post). Wormmon was a bit of coward at her beginning  but will eventually<b> be one of the most memorable </b>characters in the later half of season 2. there are various forms of wormmon, some species are yellow. wormmon is the first digimon partner that is a virus type that is a main character in the entire digimon franchise.<br />\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"http://cdn.bulbagarden.net/media/upload/thumb/5/5d/010Caterpie.png/170px-010Caterpie.png\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" src=\"http://cdn.bulbagarden.net/media/upload/thumb/5/5d/010Caterpie.png/170px-010Caterpie.png\" class=\"blog-embedded-img\" loading=\"lazy\" alt=\"Blog Image\" /></a></div>\nWormmon reminded so much of a <b>caterpie</b> then, i know now that there are new contemporaries of a <a href=\"http://bulbapedia.bulbagarden.net/wiki/Caterpie_%28Pok%C3%A9mon%29\" target=\"_blank\">caterpie</a> such as <a href=\"http://bulbapedia.bulbagarden.net/wiki/Wurmple_%28Pok%C3%A9mon%29\" target=\"_blank\">Wurmple</a> and <a href=\"http://bulbapedia.bulbagarden.net/wiki/Sewaddle_%28Pok%C3%A9mon%29\" target=\"_blank\">Sewaddle </a>. any ways . still made this image using adobe flash </div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-645235741168035005",
    "slug": "2012-vector-restored-images-tailmon-or-gatomon-of-digim-035005",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Vector: Restored Images Tailmon or Gatomon of Digimon Season 1 and 2",
    "published": "2012-01-29T01:46:00.001Z",
    "updated": "2021-09-16T08:53:39.454Z",
    "year": 2012,
    "dateFormatted": "Jan 29, 2012",
    "categories": [
      "digimon",
      "artwork"
    ],
    "excerpt": "Since I made a vector graphic of patamon...Also opted to make a one for Tailmon. .. I know most of you know her as Gatomon but i watched digimon a few years ago and the dubbers did not change her name... btw its always g...",
    "thumbnail": "assets/blog/restore%20image_gatomon.png",
    "imageCount": 2,
    "commentCount": 0,
    "comments": [],
    "wordCount": 243,
    "readingTime": "2 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/restore%20image_gatomon.png\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"239\" src=\"assets/blog/restore%20image_gatomon.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/restore%20image_gatomon.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a></div>\nSince I made a vector graphic of patamon...Also opted to make a one for <b>Tailmon.</b>.. I know most of you know her as Gatomon but i watched digimon a few years ago and the dubbers did not change her name... btw its always good to refer Patamon as a He while <b>Tailmon</b> as a She mainly because of the <b>Angemon and Angewomon</b> analogy. consequently there are some stuff that most non fans of pokemon does not know of tailmon, one most <b>non digimon </b>fans dont know that tailmon is actually a champion type digimon... meaning  a digivolution step ahead to patamon, agumon, biyomon and others... two Tailmon has a holy ring that is her main source of power... without her holy ring she is just equivalent to a rookie type of digimon... Tailmon appeared as a villain first in digimon season 1.. tailmon can punch the helll out of greyon and garurumon. tailmon is the only champion level digimon on the sereis  that can armor digivolve to the same champion level Nefertimon ... <br />\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"http://cdn.bulbagarden.net/media/upload/thumb/a/a7/196Espeon.png/180px-196Espeon.png\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" src=\"http://cdn.bulbagarden.net/media/upload/thumb/a/a7/196Espeon.png/180px-196Espeon.png\" class=\"blog-embedded-img\" loading=\"lazy\" alt=\"Blog Image\" /></a></div>\n<br />\nTailmon before was usually associated to an <a href=\"http://bulbapedia.bulbagarden.net/wiki/Espeon\" target=\"_blank\">espeon</a>.... though digimon season 1 technically came out before gen 2 of pokemon... if my memory serves me right some fans made a fanfiction having tailmon vs epseon as one of its chapters... anyways this is not a perfect reproduction and used adobe flash to draw this image... like it, +1 , tweet it.... just dont claim you have Drawn it... </div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-2185814587607998565",
    "slug": "2012-vector-restored-images-patamon-of-digimon-season-1-998565",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Vector: Restored Images Patamon of Digimon Season 1 and 2",
    "published": "2012-01-28T18:52:00Z",
    "updated": "2012-02-03T07:49:59.844Z",
    "year": 2012,
    "dateFormatted": "Jan 29, 2012",
    "categories": [
      "digimon",
      "artwork"
    ],
    "excerpt": "I know this is a non related post but I've always have emphasized to people that im not only a fan Pokemon but Digimon (when it was still good to watch) as well. I have Always been a fan of Patamon mainly because it remi...",
    "thumbnail": "assets/blog/restore%20image_patamon.png",
    "imageCount": 2,
    "commentCount": 0,
    "comments": [],
    "wordCount": 164,
    "readingTime": "1 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/restore%20image_patamon.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" src=\"assets/blog/restore%20image_patamon.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/restore%20image_patamon.png', 'Blog Image'); return false;\" alt=\"Blog Image\" /></a></div>\nI know this is a non related post but I've always have emphasized to people that im not only a fan Pokemon but Digimon (when it was still good to watch) as well. I have Always been a fan of <b>Patamon</b> mainly because it reminded me of Pikachu alot minus its personality. what Patamon has that Pikachu does not is that Patamon has a very <b>Cool Evolution lin</b>e. Imagine Pikachu vs Angemon... thunder bold oes not stand a chance to the power of the crest of HOPE.. any ways i was looking for a good png image of patamon a few days ago and I couldnt find a good one so hence I made one my own...<b> its not a perfect reproduction</b> (im no animator)... but either way if your desperate  like me you'll do everything so hence this image was produced .. I used adobe flash to make one... like, plus one it ..tweet it just dont claim you drawn this picture <a href=\"http://cdn.bulbagarden.net/media/upload/thumb/0/0d/025Pikachu.png/190px-025Pikachu.png\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" src=\"http://cdn.bulbagarden.net/media/upload/thumb/0/0d/025Pikachu.png/190px-025Pikachu.png\" class=\"blog-embedded-img\" loading=\"lazy\" alt=\"Blog Image\" /></a></div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-1444546889810298706",
    "slug": "2012-pokemon-nobungas-ambition-my-thoughts-298706",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Pokemon + Nobungas Ambition my thoughts",
    "published": "2012-01-12T18:12:00Z",
    "updated": "2012-01-31T05:33:20.931Z",
    "year": 2012,
    "dateFormatted": "Jan 13, 2012",
    "categories": [
      "Pokemon",
      "note"
    ],
    "excerpt": "I'm really looking forward for the game Pokemon + Nobungas Ambition game for DS , its been quite a while since the release of pokemon Black and White and honestly I have not played those games in quite a while not becaus...",
    "thumbnail": "assets/blog/Pok%C3%A9mon_Nobunagas_Ambition_boxart.png",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "wordCount": 475,
    "readingTime": "3 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n</div>\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/Pok%C3%A9mon_Nobunagas_Ambition_boxart.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"289\" src=\"assets/blog/Pok%C3%A9mon_Nobunagas_Ambition_boxart.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/Pok%C3%A9mon_Nobunagas_Ambition_boxart.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a></div>\nI'm really looking forward for the game <b>Pokemon + Nobungas Ambition </b>\ngame for DS , its been quite a while since the release of pokemon Black and White and honestly I have not played those games in quite a while not because I'm tried of it but its just I dont have the time.  after pokemon balck and white I was really not hoping for another spinoff games like pokemon rangers, I just find them not off my interest but this time I think I will Go and buy this new game.<br />\n<br />\nas Im trying to do more research on the game I just might well give you good sources to find them and most probably you already know where to look but for those who don't I first read about the game in bulbapedia on news article called <a href=\"http://bulbanews.bulbagarden.net/wiki/Pok%C3%A9mon,_Nobunaga%27s_Ambition_crossover_announced\" target=\"_blank\"> Pokémon, Nobunaga's Ambition crossover announced</a>, and my first thought were what the hell is this new game about? and what a cool artwork? and I didnt realize at that time it was actually a cross-over between 2 games  \n<b>Nobunaga's Ambition(a strategy game first released in japan back in '83 <a href=\"http://en.wikipedia.org/wiki/Nobunaga%27s_Ambition\" target=\"_blank\">read more on  this link</a>)</b>  and  Pokemon (need I say more?). now while im not that familiar with the translation of Nobunaga's Ambition in english characters , I actually remember that I once had this game in Japanese way back the dinosaur ages.<br />\n<div>\n<br /></div>\n<div>\nAfter some more thought on it something on the artwork reminded me of one of my most favorite games of all time<b> Suikoden </b>which will have a new game release some time soon(finally) and that thought sparked my interest for this game big time, I know the connection is not that strong but  its probably the<b> samurai/feudal feel</b> that im really interested on. if you want the latest coro-coro leaks about the game you can to <b>PokeJungle</b> look for the <a href=\"http://pokejungle.net/2012/01/11/corocoro-leaks-4/\" target=\"_blank\">latest post</a> and i do encourage you to join the discussion there as its one of the best sources for the latest information for new pokemon games or if you are the wiki type of a reader just go to bulbapedia's entry for the game @ <a href=\"http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_%2B_Nobunaga's_Ambition\" target=\"_blank\">Pokémon + Nobunaga's Ambition</a> </div>\n<div>\n<br /></div>\n<div>\nanother thing that im excited on is on how <b>Game Data(ROM) </b>translators of projectpokemon would tackle this. Im pretty much sure that most will do all their powers to contribute and translate this game as soon as its game data is released</div>\n<div>\n<br /></div>\n<div>\nIn closure this is one again of the unexpected moves of <b>Nintendo/Gamfreak</b> on how they execute games of <b>Generation V.</b> creating spin-off that is actually a mash-up is simply genius and at this time already congratulating them cause this game could be the highest selling Pokemon spin-off game of all time (just my fearless forecast). if you have any comments on this entry feel free to post your thoughts below  </div>\n</div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-9213856517054601750",
    "slug": "2011-random-thoughts-on-surviving-search-engine-optimiz-601750",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Random thoughts on surviving search engine optimization",
    "published": "2011-12-27T12:47:00Z",
    "updated": "2012-01-31T05:37:16.811Z",
    "year": 2011,
    "dateFormatted": "Dec 27, 2011",
    "categories": [
      "note",
      "Blogger"
    ],
    "excerpt": "cant really determine how to write this or even how to write it out properly but either way since i love to do things manually here it goes, \"if one can solve a riddle then why not, if one can read the unown alphabets th...",
    "thumbnail": null,
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "wordCount": 630,
    "readingTime": "4 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"http://www.seoconsultants.com.sg/sites/default/files/seo-process6.jpg\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"293\" src=\"http://www.seoconsultants.com.sg/sites/default/files/seo-process6.jpg\" class=\"blog-embedded-img\" loading=\"lazy\" alt=\"Blog Image\" width=\"320\" /></a></div>\ncant really determine how to write this or even how to  write it out properly but either way since i love to do things manually here it goes,<br />\n<br />\n\"if one can solve a riddle then why not, if one can read the unown alphabets then why not, so if thy qualifications  can do then just decipher what Intend to write on thee \" <br />\n<br />\n\"the Panda is not a pokemon however everyday of our lives we often use its creator<br />\nwe better realize that its creator is more powerful than the rather popular page that bears the colors of blue and white.\" <br />\n<br />\n\"Ranking is not the same as what we know before. it will never be like the battle tower  that our domain player will be on top but rather the parts of the domain will be on top if given the proper word combination and semantics\"<br />\n<br />\n\"meta data is primarily used by old search engines that never updated its algorithm however the legendary 3 (the creator of panda, the rather new ding and its best friend yabadoo ) have pretty much changed and is now promoting schemas .I find it very much Glorious for those who know how to edit html  yipee\"<br />\n<br />\n\"the panda plus is a gift however not so any people use it ... to climb the top you need at least an average of 3 on each page, entry, post. another issue that needs to addressed is that not all big websites use it and those who use it are are more or less those blogs that were forced to look  like it is a website\"<br />\n<br />\n\"keywords are pretty much is important as before , im not talking about meta keywords but rather anchor texts. those are the new keywords. proper combination is to be observed eg: yellow pikachu is will not render the same results vs pikachu yellow. best tip is to think like what a dumb user will type\"<br />\n<br />\n\"the danger of the semantics for searches could arise from the site navigation itself, if there are more anchor texts not related to main content consider your page to be invisible to searches, if your topic is about Y unowns and your links shows X unowns chances are you website will be like a ? unown\"<br />\n<br />\n\"link building is important, given the following conditions, right anchor text, link is reciprocated , and you are on the same topic. if you are articuno and your page is linked to a zapdos it will be alright but if you are a moltres linked to a cloud strife then its has less strength association. but if you are a lugia linked to the war on iraq, chances are you are doing harm to one another\"<br />\n<br />\n\"pages should find strength on free blogs. those free blogs are actually secret weapon to since most of theses blogs are unmoved and even have higher rankings than those who have their own domain.\"<br />\n<br />\n\"mail wont be dead, simply because its a core part of the algorithm , marking it important is like an item key for success.\"<br />\n<br />\n\"the fanpages from social networks are also a great help. people read stuff even if it is crappy.aka overshare when possibel\"<br />\n<br />\n\"rss is like the missing No# cheat to everything . and parsing some stuff from it like making a top 10 list is one method , there will be more to be discovered soon\"<br />\n<br />\n'html5 is the future as well as css3 and javascript libraries like jquery can amplify everything and the combination of the three will be the 1 hit ko for flash for websites'<br />\n<br />\nthere are many of us who handle pokemon sites so in order to thrive we must follow the new spec, cheers if you uderstood what i meant to say </div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-491328024447537716",
    "slug": "2011-how-to-speed-up-desmume-097-for-pokemon-black-and--537716",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "how to speed up desmume 0.9.7 : for Pokemon Black and White",
    "published": "2011-11-22T21:23:00.001Z",
    "updated": "2012-03-18T13:01:17.490Z",
    "year": 2011,
    "dateFormatted": "Nov 23, 2011",
    "categories": [
      "Desmume"
    ],
    "excerpt": "DeSmuMe has gone to a lot of updates since 0.9.6 and even though the DeSmuMe forum moderators are very much vocal and public about their reservations for Pokémon players, DeSmuMe is still very much lovable for its incomp...",
    "thumbnail": "assets/blog/emucr%20desmume%20logo.gif",
    "imageCount": 2,
    "commentCount": 3,
    "comments": [
      {
        "author": "Unknown",
        "published": "2011-12-12T00:12:03.768Z",
        "dateFormatted": "Dec 12, 2011",
        "text": "question: why is on my desmume, open gl is faster than soft rasterizer?? when i choose open gl. the game (pokemon black, platinum) works smoothly nd fast. the only downside is that 3d graphics were also diminished (example: no fog and environment at back of an object were see-through). all tips i saw in the net said rasterizer is faster, just want to ask mine's different???"
      },
      {
        "author": "faospark",
        "published": "2011-12-14T19:58:47.484Z",
        "dateFormatted": "Dec 15, 2011",
        "text": "from what i can remember opengl works best on 64bit computer, or at least it was on 64 bit pc that developers tried to experiment on it. i wrote this article down on the assumption that most desmume users run on 32 bit systems with the minimum requirements mentioned above. In addition there is a strong variability on graphics chips installed on each single computer/unit it just so happens that you'rs is one of the lucky ones to run pokemon games on an opengl setting"
      },
      {
        "author": "faospark",
        "published": "2011-12-14T19:58:47.484Z",
        "dateFormatted": "Dec 15, 2011",
        "text": "from what i can remember opengl works best on 64bit computer, or at least it was on 64 bit pc that developers tried to experiment on it. i wrote this article down on the assumption that most desmume users run on 32 bit systems with the minimum requirements mentioned above. In addition there is a strong variability on graphics chips installed on each single computer/unit it just so happens that you'rs is one of the lucky ones to run pokemon games on an opengl setting"
      }
    ],
    "wordCount": 1267,
    "readingTime": "7 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<br />\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/emucr%20desmume%20logo.gif\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" height=\"200\" src=\"assets/blog/emucr%20desmume%20logo.gif\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/emucr%20desmume%20logo.gif', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"163\" /></a></div>\n<div class=\"MsoNormal\">\nDeSmuMe has gone to a lot of updates since 0.9.6 and even\nthough the DeSmuMe forum moderators are very much vocal and public about their\nreservations for Pokémon players, DeSmuMe is still very much lovable for its\nincomparable compatibility for ds games, as to what and why the hell on earth\nDeSmuMe forum moderators are very much irritated every time they see the word\nPokémon is another story and probably a separate blog entry from this one.  This time I will write this down on free verse\ninstead of my usual tabular view like in 0.9.6</div>\n<div class=\"MsoNormal\">\n<br /></div>\n<div class=\"MsoNormal\">\n <i>The Question?</i></div>\n<i>\n\n</i><br />\n<div class=\"MsoNormal\">\n<b style=\"mso-bidi-font-weight: normal;\">How do you speed Up\nDeSmuMe 0.9.7 stable release  and svns ?</b>\nhmmm if you might ask in my opinion  the\nquestion is actually <b style=\"mso-bidi-font-weight: normal;\">Wrong</b> , why so?\nWell if you are not that familiar on how computers work or your premise for\ncomputers (PC/MAC/and whatever) are all the same , you better start to think because\nif at this point if you have such opinion or mindset, you should have not even\nstarted to consider using or playing around emulators. The better question is <b style=\"mso-bidi-font-weight: normal;\">how do you optimize the rendered game speed\nof DeSmuMe?, </b>and in this case for Pokémon black and white </div>\n<div class=\"MsoNormal\">\n<br /></div>\n<div class=\"MsoNormal\">\n</div>\n<div class=\"MsoNormal\">\n<i>The BreakPoint ? </i></div>\n<div class=\"MsoNormal\">\n<a href=\"assets/blog/speed%20desmume.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"145\" src=\"assets/blog/speed%20desmume.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/speed%20desmume.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a>Better check your computer  for \nthe “implied” minimum requirements to run  DeSmuMe, DeSmuMe is pretty much RAM and processor\ndependent , to check your computer’s capacity and im assuming that you are\nusing windows just go to you control panel and click systems or  alternatively for\nwindows vista and 7 just find the shortcut to your “my computer/Computer” and\nclick properties, the minimum requirements based on consortium of the many DeSmuMe\nplayers from all the forums and sites seen <b style=\"mso-bidi-font-weight: normal;\">are\n2 Gigabyte memory and at least a dual core processor</b>  which means that if you have a 4 Gigabyte Ram  and processors like I5 then your Good to go,\nor if your not logical numbers and sequence , if by knowledge you know that\nyour computer is running of low end processors  or has smaller units of ram than those mentioned\nabove, You should start considering No$GBA and mind you <b style=\"mso-bidi-font-weight: normal;\">that doesn’t mean that DeSmuMe sucks but rather your computer</b>. </div>\n<div class=\"MsoNormal\">\n<br /></div>\n<div class=\"MsoNormal\">\nNow with all those to consider, let me break down the tips to\nmaximize  your gaming experience with DeSmuMe\n(for Pokémon Black and White )</div>\n<div class=\"MsoNormal\">\n<br /></div>\n<div class=\"MsoNormal\">\n<i>Tip 1: power settings :</i></div>\n<div class=\"MsoNormal\">\nThe very first thing you need to make sure of is your power\nsettings most especially to those who use their laptop like me, is to set it on high performance,  <b style=\"mso-bidi-font-weight: normal;\">High Performance setting ensures maximum\nram consumption for DeSmuMe to better render game speed</b>. Make sure to <b style=\"mso-bidi-font-weight: normal;\">plug-in  your laptop to a power source </b>and if your\nare playing longer number of hours on your laptop just remove your battery and run your laptop\n<b>plugged</b>. </div>\n<div class=\"MsoNormal\">\n<br /></div>\n<div class=\"MsoNormal\">\n<i>Tip 2: Leave your DeSmuMe Alone</i></div>\n<div class=\"MsoNormal\">\nSince DeSmuMe is ram dependent, make sure that you are running\nDeSmuMe alone, <b style=\"mso-bidi-font-weight: normal;\">running other programs will\nmake your game’s speed really slow</b>. If you are using guides, it will be\nmuch better to read them on notepad instead of MS words. Some browsers like\nfirefox and safari consumes a lot of RAM , so therefore it is not advisable to\nplay any game in DeSmuMe while browsing.  Do not be fooled when people say to use Cheat\nengine to speeds up DeSmuMe, this is only true for some 64 bit Desktop PC that has\nmultiple cores, Im not saying that people who say cheat engine can speed up\nyour game are wrong but rather it’s not applicable in most  cases. <b style=\"mso-bidi-font-weight: normal;\">Remember\ncheat engine has or adds another process to your computer in which in effect  will also use additional RAM and will most\nprobably lessen the speed of DeSmuMe most especially if you are using a laptop/notebooks.</b>\n</div>\n<div class=\"MsoNormal\">\n<br /></div>\n<div class=\"MsoNormal\">\n<i>Tip3: be an Admin and free your ram</i> </div>\n<div class=\"MsoNormal\">\nIt always advisable to run DeSmuMe as an <b>administrator\n</b>though it does not have a direct relation to game speed but for some svns, this\ncould be very handy, another things is <b style=\"mso-bidi-font-weight: normal;\">to\nfree your RAM by disabling graphical effects and desktop gadgets of your computer</b>,\nthis will ensure maximal Physical RAM availability, you can do it on windows manually\nvia control panel or you may opt to use 3<sup>rd</sup> party software Like Tune\nUP Utilities(most reliable).</div>\n<div class=\"MsoNormal\">\n<br /></div>\n<div class=\"MsoNormal\">\n</div>\n<div class=\"MsoNormal\">\n<i>Tip 4: Render on Soft Rasterizer and enable textures but if your graphics chip has Open GL support use it .</i></div>\n<div class=\"MsoNormal\">\n3d settings- <b style=\"mso-bidi-font-weight: normal;\">select Soft\nRasterizer instead of OpenGl and tick enable textures –</b> the rest under this\ntab group are optional but just in case you are using a particular svns that programmers to run on OpenGl make sure to follow them and not rant on the world wide web of your slow experience. it does pay of to read documentations as it is very much available to the public to read except some entries on the desmume wiki page<b>(cause some of their entries a way over the top misleading)</b></div>\n<div class=\"MsoNormal\">\n<br /></div>\n<div class=\"MsoNormal\">\n<i>Tip 5: Make use of the Hot Key configurations and think\nabout frame skip settings</i></div>\n<div class=\"MsoNormal\">\nhot key designated\nfunctions of DeSmuMe is most often not used by many people but just so you know\nthis keys works best most especially in tight closed environments and on battles of Pokémon\nblack and white. Like the <b style=\"mso-bidi-font-weight: normal;\">Fast forward Toggle,\nwhich is an on demand on and off faster fps , is very useful in battles as it can\nspeed up transitions</b>.  Frame skip\nsetting does not ensure faster game, it only applies to 2d events or graphics that is rendered frame by frame like battles.\n<b style=\"mso-bidi-font-weight: normal;\">The higher the Frameskip value is set\nthe less smooth graphics will be rendered. remember pokemon black and white is not 2d </b></div>\n<div class=\"MsoNormal\">\n<b> </b> </div>\n<div class=\"MsoNormal\">\n<i>Tip 6: sounds and filters- is actually your preference</i></div>\n<div class=\"MsoNormal\">\nThe idea is the <b style=\"mso-bidi-font-weight: normal;\">more\nbad the sounds the faster the game will be</b>, Need I say more about that? if you want to view the game in a much larger screen I highly suggest to not use filters cause they may look good graphically at a static view but once you move you will see that most of the desmume filters dont actually work or look good in pokemon games. </div>\n<div class=\"MsoNormal\">\n<br /></div>\n<div class=\"MsoNormal\">\n<i>And lastly </i></div>\n<div class=\"MsoNormal\">\n<i>Tip 7: Emulation and wifi settings</i></div>\n<div class=\"MsoNormal\">\nA lot of people love to use the wifi simulation in DeSmuMe,\nbut if you want speed, turn off everything under the Bios, firmware and General\ntab group. <b style=\"mso-bidi-font-weight: normal;\">Activate the wifi settings\nonly when needed</b> or on demand.  External firmware\nactually adds and additional process for DeSmuMe and that is decrypting the\nfirmware and synching your game data to it constantly while not shutting down DeSmuMe’s\nown firmware. </div>\n<div class=\"MsoNormal\">\n<br />\n<i>Tip 8: Tips 5,6,7 refers to tools</i><br />\ncombining the tools from these items is collectively a part of the innate function of desmume which is tool assisted speed running of games or TAS . TASing is a process where in you modify/ manipulate the normal circumstances of a particular game and a desired or accidental effect using a tool or a set of tools. So if you know what is this and how to do it... <b>you will realize my reservations on the faqs in the desmume wiki</b><br />\n<br /></div>\n<div class=\"MsoNormal\">\nin closure these are just my tips for you . at the end of the <b>day there is no actual black and white rule as to what the settings for desmume is</b>. each game has its own and we should be thankful that at least the desmume developers still configures desmume to be compatible for pokemon games  </div>\n</div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-2434567873307655135",
    "slug": "2011-dynamic-views-of-blogger-stuff-to-consider-for-oth-655135",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Dynamic Views of Blogger: stuff to consider for others, but good enough for me",
    "published": "2011-11-20T14:25:00.001Z",
    "updated": "2011-11-21T19:12:03.595Z",
    "year": 2011,
    "dateFormatted": "Nov 20, 2011",
    "categories": [
      "note",
      "Blogger"
    ],
    "excerpt": "Let me start by saying that , Dynamic view/ template are freaking gorgeous, good job google and blogger for integrating jquery in the UI or template . Back Story: For about a few weeks now ive been considering to try and...",
    "thumbnail": "assets/blog/blogger1.png",
    "imageCount": 2,
    "commentCount": 0,
    "comments": [],
    "wordCount": 672,
    "readingTime": "4 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<br />\nLet me start by saying that , Dynamic view/ template are freaking gorgeous, good job google and blogger for integrating jquery in the UI or template .<br />\nBack Story: <br />\nFor about a few weeks now ive been considering to try and do a test drive of the very highly experimental version of blogger templates which is called dynamic views.  and much to my knowledge in handling html and css Ive been wondering how the hell on earth i am not able to update my template to the dynamic view.<br />\n<br />\nAs it turns out the problem was in my settings, Ive set the feeds into custom mode primarily because i'm parsing contents here to my other site using feed burner in which i just need snippets of the contents of my blog but in order to use dynamic views, you need to publish your feed as  <b>Full feeds  </b> instead of snippets.  in the process of changing the settings i was surprised to parsed full feeds using feed burner. It went hay wire to be honest on my other site.  any ways going back, when I  was able to activate the dynamic view, I was able to appreciate the effort of the blogger team for a fine job.<br />\n<br />\n<b>Cons</b> <br />\nthe Biggest criticism of  the dynamic view/ template is the loss of all your gadgets including friend connect  , and all of the other featured gadgets of the older blogger blog. another bad thing is you cant edit html, a thing for those semi code wanderers to dislike. and lastly very few people use and is not that of a popular choice for the many,<br />\n<br />\n<b>Tip: </b>if you are affiliated or at least somebody who supports other blogs you can re-create the blog listing by creating a page and simply outline your list of hyper links there.in this manner you have just simply recreated your blog-list gadget in the event you switched to dynamic views.<br />\n<b><br /></b><br />\n<b>Pros: </b><br />\n<ul style=\"text-align: left;\">\n<li>site speed for loading will be very much faster that what your previous layout </li>\n<li>you site visitor is given the choice to which type of dynamic view they want to see your blog </li>\n</ul>\n<br />\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/blogger1.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"84\" src=\"assets/blog/blogger1.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/blogger1.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a></div>\n<a href=\"assets/blog/blogger2.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"85\" src=\"assets/blog/blogger2.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/blogger2.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a> and the following are pros in terms of stats for you blog<br />\nDynamic Views can<br />\n<ul style=\"text-align: left;\">\n<li>dramatically increase your page views </li>\n<li>dramatically decrease your site's bounce rate </li>\n</ul>\nafter just 2 days from switching to dynamic page views just catapulted and  the bounce rate just drop and if your familiar with search engine optimization, It can only mean one thing, <b>and that is higher visibility on search engines</b><br />\n<br />\n<br />\n<br />\n<br />\n<br />\nand for me those last 2 items is essential for any blog in the world<br />\n<br />\nCss can be also modified and its always better to edit your css with over rides, just simply find templates on your dashboard and click template and under the advance settings you can put your over rides<br />\ntry to consider the following classes and ids when you are editing<br />\n<br />\n<ul style=\"text-align: left;\">\n<li><span ><span style=\"font: 7pt\"Times New Roman\";\"> </span></span>.title a{-this will affect site's name Color}</li>\n<li><span ><span style=\"font: 7pt\"Times New Roman\";\"> </span></span>.title a:hover{ -this will affect site's name\nunderline color when hovered }</li>\n<li><span ><span style=\"font: 7pt\"Times New Roman\";\"></span></span>#content{ this will affect the main body of the\npost and good thing to note this is css3 background compatible}</li>\n<li><span ><span style=\"font: 7pt\"Times New Roman\";\"> </span></span>#header .header-bar .title h1 { -this will\naffect site's name Color and can also add css3 here like text shadows   }</li>\n<li><span ><span style=\"font: 7pt\"Times New Roman\";\"> </span></span>#header .header-bar { -this will affect site's\nHeader Block, this is also css3 gradient compatible }</li>\n<li><span ><span style=\"font: 7pt\"Times New Roman\";\"> </span></span>#header .header-bar .title h3 {-this will affect\nsite's Tagline }</li>\n<li><span ><span style=\"font: 7pt\"Times New Roman\";\"> </span></span>#header .header-drawer { -this will affect\nsite's header navigation block, this is also css3 gradient compatible}</li>\n</ul>\nif you are looking for an example for those overrides , well you are viewing one right now  <br />\n<br />\nas for the latest the blogger team says that  gadgets will be on the way very soon <br />\n<br />\nfor additional pros and cons on dynamic views you can view more on the site<br />\n<a href=\"http://www.mybloggertips.com/2011/09/pros-and-cons-of-blogger-dynamic-views.html\" target=\"_blank\">www.mybloggertips.com</a><br />\n<br />\nif you want to start on creating your css3 gradient backgrounds go to<br />\n<a href=\"http://www.colorzilla.com/gradient-editor/\" target=\"_blank\">http://www.colorzilla.com</a><br />\nif you want to add css3 effects on your site then go to <br />\n<a href=\"assets/blog/00000000000037363F000000_22.png\" target=\"_blank\" rel=\"noopener noreferrer\" target=\"_blank\">http://css3generator.com/</a><br />\n<br />\nthats it for now everyone </div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-7795712483006991285",
    "slug": "2011-thoughts-on-the-possible-remake-of-pokemon-ruby-an-991285",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "thoughts on the possible remake of Pokemon Ruby and Saphire",
    "published": "2011-11-18T15:59:00.001Z",
    "updated": "2012-01-06T14:55:52.877Z",
    "year": 2011,
    "dateFormatted": "Nov 18, 2011",
    "categories": [
      "Pokemon"
    ],
    "excerpt": "There has been a lot of discussion about the possible remake of the paired versions of Ruby and Sapphire aka the primary games of the third generation of Pokémon. And to be honest I have my mixed feelings about the remak...",
    "thumbnail": "assets/blog/pokemonsaphirey%20brain.jpg",
    "imageCount": 4,
    "commentCount": 0,
    "comments": [],
    "wordCount": 1232,
    "readingTime": "7 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<br />\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"http://cdn.bulbagarden.net/media/upload/thumb/8/80/Pokemon_Ruby_boxart_EN-US.jpg/250px-Pokemon_Ruby_boxart_EN-US.jpg\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"200\" src=\"http://cdn.bulbagarden.net/media/upload/thumb/8/80/Pokemon_Ruby_boxart_EN-US.jpg/250px-Pokemon_Ruby_boxart_EN-US.jpg\" class=\"blog-embedded-img\" loading=\"lazy\" alt=\"Blog Image\" width=\"200\" /></a></div>\n<div class=\"MsoNormal\">\nThere has been a lot of discussion about the possible remake\nof the paired versions of Ruby and Sapphire aka the primary games of the third\ngeneration of Pokémon.  And to be honest I\nhave my mixed feelings about the remake, one ,those two games made me stop\nplaying Pokémon and two, is there a need for it? I have strong reservations for\nthe third generation of Pokémon  games\nlet alone the Pokémon themselves introduced in generation III had a lot of\nmisses as to in terms of connecting itself to the 1<sup>st</sup> 2 generations\nof games.<br />\n<br /></div>\n<div class=\"MsoNormal\">\n<a href=\"http://cdn.bulbagarden.net/media/upload/thumb/3/3a/Pokemon_Sapphire_boxart_EN-US.jpg/250px-Pokemon_Sapphire_boxart_EN-US.jpg\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"200\" src=\"http://cdn.bulbagarden.net/media/upload/thumb/3/3a/Pokemon_Sapphire_boxart_EN-US.jpg/250px-Pokemon_Sapphire_boxart_EN-US.jpg\" class=\"blog-embedded-img\" loading=\"lazy\" alt=\"Blog Image\" width=\"200\" /></a>Now I know there are a lot of fans of the third generation\nof games, but I think I am one of the few OG(original) players of Pokémon that\nsaid , “Ok I need to move- on with my life”. To me playing Pokémon was and still is both\ncombined amusement and fun regardless of what stat my Pokémon has, to me at\nleast at the time when I first started playing my Japanese green version (I did\nnot even know that soon it will be the famous Pokémon game we know)  it was simply the act of collection of the 150 Pokémon(mew\nexcluded)  and finishing the game , and\nit follow suite when 2<sup>nd</sup> gen was introduced. I remember the day when\nwe put so much regard to mew and celebi, \nhow powerful mewtwo was and the hell we care about breeding Pokémon, <b>it\nwas those days that we don’t have wifi battles</b> but we do have our link cables<b>, it was those days that Rare\nCandies were much even more important than pokeballs</b>, an not to mention <b>MissingNo</b>\nin Cinnabar islands was a taboo topic as well as even mentioning  Visual Boy advance. </div>\n<div class=\"MsoNormal\">\n<br />\nLooking Back, designs of the first 2 generations of Pokémon was not about detail but more of\nindividuality of the family line or specie. In my opinion the first 2\ngenerations of Pokémon were very much simple in terms of design and yet it has\nuniqueness in each and every single one of them.  </div>\n<div class=\"MsoNormal\">\n<a href=\"assets/blog/pokemonsaphirey%20brain.jpg\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" height=\"200\" src=\"assets/blog/pokemonsaphirey%20brain.jpg\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/pokemonsaphirey%20brain.jpg', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"200\" /></a>When the 3<sup>rd</sup> generation of Pokémon games went out\nthis is what I had in mind    </div>\n<b> kyogre reminded me so much of whamon</b> while <b>Groudon reminded me so much of  Guilmo</b>n.<br />\n<br />\nThe third gen game felt so distant and disconnected, Ironically set in a distant land of called Hoenn.<br />\n<a href=\"assets/blog/pokemonruby%20brain.jpg\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" height=\"200\" src=\"assets/blog/pokemonruby%20brain.jpg\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/pokemonruby%20brain.jpg', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"200\" /></a>The new Game mechanics of pokemon games were all fine to me like the introduction of characteristics, the rise of PID EV and IVs(not exactly sure). it was alright for me but my greatest contention to it is that the <b>new generation of pokemon did not feel like it was pokemon</b>. It felt like digimon of some sort and do not get me wrong, I am both a fan of digimon and pokemon. But with a lot of new things introduced in the new gen that i just started looking for the old 200+ pokemon. while indeed i played ruby then, you cant imagine how much I miss the older gen<b> to the point that my bellsprout was even more valuable than my torchic</b>. it was that bad.  there were a lot of instances in the game that i was just breezing through it. at some extent I desperately needed a guide cause <b>I was Just Lost in Hoenn</b>. Mind you the only town that I remember in Hoenn was Littlerot or probably it was not even littlerot. it was just an arghhh point for me about pokemon.<br />\nThe link cable was replaced by infrared in gameboy advance which i though was good, and then the beauty contest was introduced , graphics had improved way much and other stuff. but my point is simply that the fact that <b>Nintendo Gamfreak sat the bar it too high</b> that there was so much that, it felt that generation 3 was the end of pokemon for me... well at least at that point in time. in addition sales was not as high as the previous two generations.<br />\n<br />\nthis down fall of sales lead to the over compensation that Nintendo did with Pokemon Emerald, if you thought Ruby and Sapphire was awesome then Emerald would be epicness. and to top it off so then, gen I fans, made their mouths shut-up when Gamefreak/Nintendo  made firered and leafgreen.<br />\n<br />\nNow  will I be happy if ruby and sapphire will have a remake version?  the answer is not really, but i do hope the enhancements would wow me just like they did in Gen IV and GenV. <br />\nIs there a big chance that the remake is possible? I say yes But the odds are not the same as HeartGold and Soul Silver and FireRed and LeafGreen, why? LeafGreen and FireRed were released because it had a very strong purpose for the gaming franchise and that is to connect Gen I pokemon and Gen II Pokemon to Gen III while the HGSS pair were to serve and extent the capabilities of the Nintendo DS and Following up the success of LGFR (money generation/profit for nintendo and gamefreak).  the first two gen had such a strong following that its fans crosses people born at least upto early 80's. you know Nintendo gamefreak takes into account its audience quite well .<br />\n<br />\nNow with those two points lets try to add another factor. normally the remakes are game releases based on the response of the fans of every current pokemon generation the idea is, profit expansion amidst success but more recently its seems that the remake pattern might be not a pattern at all, all because of generation V, pokemon Black and White. if you haven't noticed it yet, all of the things nintedo does lately are unexpected stuff, examples are the number of pokemon in gen V, agreeing that Isshu be changed to unova, gen V pokemon has no relation to previous pokemon generations and them developing pokemon black in white and have it featured in DS instead of 3ds and lastly the sudden dropping the price of Nintendo 3ds. so in my opinion if Nintendo does its regular pattern for pokemon games it will be more losses to them, but if they keep the unexpected things then it can catapult them to have more income in the long run. <br />\n  <br />\nI cant figure out the purpose  of the remake of pokemon ruby and sapphire. It would be much better of they try to make a remake of the third related game to the paired versions like the remake of Yellow, Crystal or Emerald, If Nintendo does try to make a remake of the three games it would be much better in terms of sales .<br />\n<br />\ncollectively since the green light for the most gray area of pokemon games, the 3rd game of GenV,  is almost at hand. i do wish nintendo would do great in Pokemon Gray,  but for the remake of ruby and sapphire ?  I say to nintendo to keep your time in the development of the third game of pokemon black and white cause i think there is No urgency for such a remake of Ruby and Sapphire let alone Ninetendo 3ds is not even considered a new generation hand held device <br />\n<br />\nTell me what you think guys? Do we really need a remake of ruby and sapphire? comment down bellow and share your thoughts   <br />\n<div class=\"MsoNormal\">\n<br /></div>\n</div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-3834040264610650463",
    "slug": "2011-there-will-be-changes-by-october-650463",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "There will be changes by October",
    "published": "2011-09-24T12:29:00Z",
    "updated": "2011-12-13T04:09:22.778Z",
    "year": 2011,
    "dateFormatted": "Sep 24, 2011",
    "categories": [
      "PKM Code Depository  Update"
    ],
    "excerpt": "In relation to Pkm code depository . Ill announce it here that there will be changes that will be happening sometime in October . whatever it is just stick around. it something that I've been plannning to do for sometime...",
    "thumbnail": "assets/blog/thedepoicon.png",
    "imageCount": 1,
    "commentCount": 1,
    "comments": [
      {
        "author": "Crowbar Clyde",
        "published": "2011-10-19T19:36:20.695Z",
        "dateFormatted": "Oct 20, 2011",
        "text": "I'm a creative writer; what kind of collaboration are you looking for?"
      }
    ],
    "wordCount": 190,
    "readingTime": "1 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/thedepoicon.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" src=\"assets/blog/thedepoicon.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/thedepoicon.png', 'Blog Image'); return false;\" alt=\"Blog Image\" /></a></div>\nIn relation to Pkm code depository . Ill announce it here that there will be changes that will be happening sometime in October . whatever it is just stick around.  it something that I've been plannning to do for sometime now and hopefully it will be successful. wish me luck guys. and as of the moment and by the way this blog aint going no where. ill keep this blog open for a long time.<br />\n<br />\n (UPDATE)<br />\nsite Moved to pkmcodedepo.net<br />\nI need some time to prepare for the new stuff in PKM Code Depo. Hope fully before the Third Year Anniversary of the site  It'll be done and yes , Since it is already Ber months I realized the Pkm Code Depo will be turning 3 years now, from faospark.webs.com to pkmcodedepo.iblogger.org what would be next? anyways Im looking for some people and if you happen to be creative writer or some body who Draws anything that is anime related please feel free to message me on Pkm Code Depo or here on my blog or on google plus if you are interested in collaboration<br />\n<br />\nthats is for now thanks </div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-573127716800556779",
    "slug": "2011-pokemon-movie-whiteblack-victini-and-zekromreshira-556779",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Pokemon Movie White/Black Victini and Zekrom/Reshiram- what?",
    "published": "2011-09-24T10:50:00Z",
    "updated": "2011-11-19T12:38:39.611Z",
    "year": 2011,
    "dateFormatted": "Sep 24, 2011",
    "categories": [
      "Pokemon",
      "Pokemon Black and White"
    ],
    "excerpt": "im really looking forward for the next movie of Pokemon , but first let me just say that Generation V of Pokemon is I think the only Generation that can rival the 1st 151 because I think this is the only generation that...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 256,
    "readingTime": "2 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<iframe allowfullscreen=\"\" frameborder=\"0\" height=\"182\" src=\"http://www.youtube.com/embed/W2cQ2SWUaaE\" width=\"300\"></iframe>\n<br />\n<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<br />\nim really looking forward for the next movie of Pokemon , but first let me just say that Generation V of Pokemon is I think the only Generation that can rival the 1st 151 because I think this is the only generation that is a generation by itself.. you know no ad-dons on for the past Gens and more importantly in the relation to the games Most of the new pokemon in Generation V are kinda built to compete ..meaning has Higher stats than previous ones<br />\n<br />\nNow going back to the Movie. Im excited because I have not watched the Japanese one.. which is kinda new to me cause all of the past Pokemon Movies  i was able to the japanese release. Maybe i am getting old no longer resorts to you know taboo stuff to get movies online. anyway from what I know is that the japanese released two movies so i suppose judging from the title  courtesy of pokejungle.net<br />\n<h2 class=\"posttitle\">\n\n<a href=\"http://pokejungle.net/2011/09/19/pokemon-the-movie-whiteblack-victini-and-zekromreshiram/\" rel=\"bookmark\" title=\"Permanent Link to Pokemon the Movie: White/Black Victini and Zekrom/Reshiram\">White/Black Victini and Zekrom/Reshiram</a></h2>\nI suppose the movie will be released as one or simultaneous? I actually dont know I don't want spoilers though. now for some stuff on the movie trailer I'm curious on why Ash's eyes were red.. and why the heck on earth the title of the movie is like that . I mean It kinda resembles an ambigram or an analogy question or verbal reasoning type of question in college entrance exams.<br />\n<br />\nany ways feel free to take comment below for your insights and Il be writing down my next post <br />\n<br /></div>\n</div>\n"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-183366748163114086",
    "slug": "2011-beware-of-them-114086",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Beware of them",
    "published": "2011-08-15T10:25:00Z",
    "updated": "2011-11-19T16:40:18.424Z",
    "year": 2011,
    "dateFormatted": "Aug 15, 2011",
    "categories": [
      "note",
      "PKM Code Depository  Update"
    ],
    "excerpt": "I am grateful that PKM code depository has 102 Followers, thank you for those who keeps visiting the website. Though have to tell you guys that I'm not only one who is managing the website I have very Helpful assistant w...",
    "thumbnail": "assets/blog/ex2.jpg",
    "imageCount": 1,
    "commentCount": 1,
    "comments": [
      {
        "author": "[ℋρ] 'ท вσℓτ sτriкє -",
        "published": "2011-08-16T15:58:59.547Z",
        "dateFormatted": "Aug 16, 2011",
        "text": "I still can not even enter the site :("
      }
    ],
    "wordCount": 616,
    "readingTime": "4 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/ex2.jpg\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" height=\"201\" src=\"assets/blog/ex2.jpg\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/ex2.jpg', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a></div>\nI am grateful that PKM code depository has 102 Followers, thank you for those who keeps visiting the website. Though  have to tell you guys that I'm not only one who is managing the website I have very Helpful assistant who have full access to everything ,that admin even uses my mail, that person's function is to search very much hidden websites almost invisible to the naked eye and see if contents of pkm code depo are copied or terms and conditions are violated, we have many cases of outright plain stupidity by users and to some extent shocked on how Gamers more specifically Kids who wants to have a website on their own lambast the work of PKM code Depository and moreover rose to fame telling their website followers that its their work. Mike you are excluded from what I said  <br />\n<br />\nTo those who are very much consistent in their existence and still have their domains up especially those forums that was managed by people from the previous incident.   I have just one simple message to you and your comrades whom you have decieved since you bragged your ultimate huge library of Pokemon Platinum Codes which were based of faospark.webs.com... stop pretending you know what you do. I know you are a member of projectpokemon as well as GBAtemp, you have contributed a code their that was generated using pokeSav. Does that make you a coder? BIG NO, did the I tell the topshots of code hacking about you? No because I want to be nice and let them find out who you are  though im starting to tell one... you and your company are kids... you have a long way to go and you can start changing by means of and tell your followers about your mistake. you tell kids to NEVER FEAR CAUSE \"YOUR\" CODES are there to help them. Since when those things you post are your codes? since you copied them? and publish them and tell everyone \"hey its me im your life saver im the GOD of codes in this forum praise me\"... shut the door kids... you dont even understand what is loop in AR. and moreover its hieroglyphic for some of your members. in fact one even said \"I dont understand it\". you brag about a thing and yet you cant commit to it... I just dont get you <br />\n<br />\nPKM code depository does even claim the rights of the codes. sharing them is fine but copying contents from it and do not credit the website or coders who made those codes is an utter violation of Creative commons license of the website, this license is more than above the terms and conditions we have put on the pages of the codes. since content is part html structure and css it simply means it follows suite that you cant reproduce content found in it that easily. the waiver section is important  if you are a webmatser all I need to know is what your website what are the contents you to be on your pages that simple. if you are a regular vistor and you want to share on other websites give us a back link... I get this often... some of you share the pages of the website on chatrooms or boxes. some use private messages on serebi forums...  i just want you to know that I can track down who visits the website... In fact some of you even saves pages on the site and access it on different time intervals .<br />\n<br />\nIm really getting tired i dont know how exactly i will end this entry but none the less venting is a stress reliever... Good DAY </div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-3161622034169616862",
    "slug": "2011-down-time-part-my-fault-616862",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "down time - part my fault?",
    "published": "2011-07-19T18:03:00Z",
    "updated": "2011-07-24T11:30:04.634Z",
    "year": 2011,
    "dateFormatted": "Jul 20, 2011",
    "categories": [
      "PKM Code Depository  Update"
    ],
    "excerpt": "Update: the site is running now. this is just a quick entry about pkmcodedepo.iblogger.org, yup indeed I did update it but for some really weir reason the server had a downtime when i did it so the event was messed up. I...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 5,
    "comments": [
      {
        "author": "[ℋρ] 'ท вσℓτ sτriкє -",
        "published": "2011-08-13T23:06:37.589Z",
        "dateFormatted": "Aug 14, 2011",
        "text": "I can not even go 11 !!!!!!!!!!! and urgently need to see the codes of Pokemon black versioooon D:"
      },
      {
        "author": "[ℋρ] 'ท вσℓτ sτriкє -",
        "published": "2011-08-13T17:21:13.402Z",
        "dateFormatted": "Aug 14, 2011",
        "text": "I still can not come in, Are you saying the same as before, page unavailable."
      },
      {
        "author": "[ℋρ] 'ท вσℓτ sτriкє -",
        "published": "2011-07-22T10:22:19.990Z",
        "dateFormatted": "Jul 22, 2011",
        "text": "Nor am I able to enter the site, I wanted both of Pokémon Actions Replays White TT"
      },
      {
        "author": "faospark",
        "published": "2011-07-24T11:28:11.960Z",
        "dateFormatted": "Jul 24, 2011",
        "text": "its accessible now"
      },
      {
        "author": "faospark",
        "published": "2011-07-24T11:28:11.960Z",
        "dateFormatted": "Jul 24, 2011",
        "text": "its accessible now"
      }
    ],
    "wordCount": 171,
    "readingTime": "1 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">Update: the site  is running now. <br />\nthis is just a quick entry about pkmcodedepo.iblogger.org,<br />\nyup indeed I did update it but for some really weir reason the server had a downtime when i did it so the event was messed up. I actually don't know what exactly happened to 0fees but it might be the update that kind caused the hay wire  in any case I'm working on their parent server 0fees now so hopefully the site will be back in a few hours, Btw I made an error in redoing the subdamin update on bytehost ..... grr<br />\n<br />\nUpdate. the website seems to be online now and im doing the re-directs Hopefully im done in a shake. sidebar gadgets are still not up cause im still figuring out what to implement. any ways that's is it for now.<br />\n<br />\nUpdate I'll be reverting back to .html  as the php version of the site seems to be buggy. dont get me wrong my local test server seems not to have a an problem <br />\n<br />\n</div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-4961765435253737696",
    "slug": "2011-integrating-desmume-097-svn-with-r4-cheat-database-737696",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Integrating DeSmuMe 0.9.7 svn with r4 cheat database",
    "published": "2011-05-26T14:32:00Z",
    "updated": "2011-12-13T04:43:46.304Z",
    "year": 2011,
    "dateFormatted": "May 26, 2011",
    "categories": [
      "Desmume",
      "Action Replay"
    ],
    "excerpt": "for the updated version of this guide go to desmume-R4Data.htm This method will allow you to still use cheats you have entered in the game prior to integrating with the r4cheat database. Think of the r4cheat database as...",
    "thumbnail": "assets/blog/r4%20databse.webp",
    "imageCount": 3,
    "commentCount": 4,
    "comments": [
      {
        "author": "Dheeraj Raghav",
        "published": "2011-08-11T11:53:24.474Z",
        "dateFormatted": "Aug 11, 2011",
        "text": "hello, this is very good information for me i am looking for it i have search many websites,but know i get the actual information thanks.Kashmir,glory of India, is poetry of nature. The beauty of Kashmir has always attracted travelers and emperors alike to appreciate the enchanting wonder that Kashmir is. A <a href=\"http://www.ekashmirtour.com/\" rel=\"nofollow\">Kashmir Tour Packages</a> is an experience of a lifetime, unforgettable in every way. The Kashmir holidays experience is no less splendid than a most beautiful dream, the kind of which we see with our eyes open. From the quiet sunset on Dal Lake in Srinagar to the thrilling rush of white water rafting adventure sports of Gulmarg, Kashmir has a plethora of unforgettable experiences to offer to the traveler. In fact, the beauty of Kashmir can be summarized into three distinct categories, the foothill plains of Jammu, the beautiful lakes and valleys of Kashmir (Gulmarg, Sonmarg, Pahalgam, Srinagar etc) and the magnificent mountains of Ladakh and Leh. This is the reason we offer tour packages encompassing these three distinct regions of Kashmir. Kashmir is also a holy land with pilgrims visiting the Amaranth Siva-Linga made of ice and also the Vaishno Devi temple pilgrimage. Therefore, if you are a pilgrim to Kashmir, you should choose the tour package that takes you on your pilgrimage."
      },
      {
        "author": "faospark",
        "published": "2012-01-18T06:19:44.358Z",
        "dateFormatted": "Jan 18, 2012",
        "text": "thanks for the compliment, as to in terms of cheats on the database that are not working, actually depends on how well made the database was created, be reminded that there are different sources in which you can procure a r4cheat data base in which almost all are made for free or open-source. in this context we can not disregard the human component that is involve in the process, i do have an updated version of this article and pkmcodedepo.net and on one the links there points to the most reliable source of the database(i think its also on in this page). the best way to deal with non working codes is to identify which code that is not working and submit a query on the discussion page of the source or find someone or a site that you think that can answer or test the code that is in question. in addition we must also consider the users themselves . most of the time its not the code that is wrong but rather users dont seem to understand additional instructions that a code has and its also good to point out that many code users like to activate at least 6 or more codes at the time in which in general is bad because AR cheats as may sound bad as it seems will always do its function and that is to modify how the RAM of the Game behaves,so it follows that too many codes at the same time can make the game go haywire or nullify an effect that another cheat has."
      },
      {
        "author": "jemt waker",
        "published": "2012-01-18T05:39:26.092Z",
        "dateFormatted": "Jan 18, 2012",
        "text": "I have heard about R4 cheat very well. But i haven't find it on web. Your article is really blissful for me. But my colleague recommend that sometime R4 cheat doesn't work.\n<a href=\"http://r4isdhc-r4ds.com/\" rel=\"nofollow\">r4 uk</a>"
      },
      {
        "author": "faospark",
        "published": "2012-01-18T06:19:44.358Z",
        "dateFormatted": "Jan 18, 2012",
        "text": "thanks for the compliment, as to in terms of cheats on the database that are not working, actually depends on how well made the database was created, be reminded that there are different sources in which you can procure a r4cheat data base in which almost all are made for free or open-source. in this context we can not disregard the human component that is involve in the process, i do have an updated version of this article and pkmcodedepo.net and on one the links there points to the most reliable source of the database(i think its also on in this page). the best way to deal with non working codes is to identify which code that is not working and submit a query on the discussion page of the source or find someone or a site that you think that can answer or test the code that is in question. in addition we must also consider the users themselves . most of the time its not the code that is wrong but rather users dont seem to understand additional instructions that a code has and its also good to point out that many code users like to activate at least 6 or more codes at the time in which in general is bad because AR cheats as may sound bad as it seems will always do its function and that is to modify how the RAM of the Game behaves,so it follows that too many codes at the same time can make the game go haywire or nullify an effect that another cheat has."
      }
    ],
    "wordCount": 753,
    "readingTime": "4 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<b> for the updated version of this guide go to</b> <a href=\"http://pkmcodedepo.net/main/articles/desmume-R4Data.htm\">desmume-R4Data.htm</a> <br />\nThis method will allow you to still use cheats you have entered in the game prior to integrating with the r4cheat database. Think of the r4cheat database as storage or library where you can get the codes at anytime.<br />\nThings you need <br />\n<ul style=\"text-align: left;\">\n<li>Latest SVN of DeSmuMe download it here: <span style=\"font-size: 11pt;\"><a href=\"http://goo.gl/RSd5M\">http://goo.gl/RSd5M</a></span></li>\n<li>Latest r4cheat database: download it here: <span style=\"font-size: 11pt;\"><a href=\"http://goo.gl/QCZUE\">http://goo.gl/QCZUE</a></span></li>\n<li>A game (eg: Pokémon black)</li>\n</ul>\nNow simply extract the latest SVN of DeSmuMe in to your usual folder of emulator. If this is the first time you are going to use DeSmuMe you have to begin by opening a ROM. In that wat the default folders will be automatically set-upped for you.<br />\n<br />\nThe default folders of DeSmuMe are as follows  :<br />\nAviFiles, Cheats,Roms Firmware,Language, State, Screenshots, Battery and Lua,<br />\nCheats: is where your AR codes and DeSmuMe cheats are stored, this is the folder where we are going to store USRCHEAT.DAT file (the database)<br />\nSo therefore <br />\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/r4%20databse.webp\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"320\" src=\"assets/blog/r4%20databse.webp\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/r4%20databse.webp', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"297\" /></a></div>\n<ol style=\"text-align: left;\">\n<li>Extract the database to the cheats’ folder; make sure to keep its original name.</li>\n<li>Now open   DeSmuMe and tap the Config Tab and look and click for the submenu “Path Settings” and a dialogue box will open </li>\n<li>Look for the R4 cheats database file name and select usrcheat.dat </li>\n<li>Then run your game, under the emulation tab select Cheats then list </li>\n<li>Cheat list dialogue box will open, on the lower right of the dialogue box click the cheats base menu and the a dialogue box containing Pokémon black codes stored in the r4cheat data base will pop-out</li>\n<li>Now from here: select the codes you want to be included on the current DeSmuMe cheat database you are using ; select a code then click add it will prompt you back to the Cheat List dialogue box</li>\n<li>Finally the Cheat List dialogue box look for the name of the code you have recently added and that’s it (its ur choice if you want to turn it on or not heheh)</li>\n</ol>\n<a href=\"assets/blog/r4%20databse2.webp\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"199\" src=\"assets/blog/r4%20databse2.webp\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/r4%20databse2.webp', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a>The good thing about the r4 cheat database is that it automatically detects the game you loaded on DeSmuMe using its game ID just like what  it does on No$Zoomer an independent addon developed to enhance NO$GBA (because it lacks updates)<br />\n<br />\nNow let me take this opportunity to discuss certain codes that has no value or worth for DeSmuMe <br />\nThey are the following: <br />\n<ul style=\"text-align: left;\">\n<li>Disable 3D Edge Marking</li>\n<li>Backlight Codes</li>\n<li>Load ROM and fix saving in No$GBA</li>\n</ul>\nThe Disable 3D Edge Marking code was specifically developed for no$Gba players. why you  ask? The shear 3d software engine that runs no$gba was last updated way back 2008 and from that point on… game developers have developed certain ways on how to make things look or appear on your Nintendo DS screen. A thing that DeSmuMe have successfully responded with, now, what does the code exactly does? Since Pokémon black and white now runs on a 3d environment (sort of) the edges of the sprites of the characters, trees and buildings has a certain degree of light or transparency effect in its colors and edges if the emulator cannot run it then what it would appear to your screen would vary from what you can see in an actual DS  as seen in the illustration below.<br />\n<br />\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/3d%20edge%20mark.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" height=\"173\" src=\"assets/blog/3d%20edge%20mark.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/3d%20edge%20mark.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"400\" /></a></div>\nto put more light into it. your emulator would interpret it wrongfully and hence the effect on the left side of the illustration. programming wise if we disable it will remove the cause of the error graphically. by disabling this would leave us with the bare sprite. its like peter pan not having a shadow or tinker bell not glowing and in effect would give a closer simulation of the screen of a real nintendo ds. the code does not have value for desmume because it is part of the settings of the emulator you can check the 3d settings yourself. regardless of the code desmume can run pokemon ds games with no graphical glitches.   <br />\n<br />\nThe ds Back light codes is very much self explanatory I guess in terms why it won’t work on DeSmuMe and No$.<br />\n<br />\nLoad ROM and fix saving in No$GBA code is specifically made for no$ because it lacks certain load binaries on it if you are gonna ask why? Ill say it again… IT LACKS UPDATES.<br />\n<br />\nOn closing, I must say that the move of the programmers of DeSmuMe to include the r4cheat database feature for the emulators is a very smart move and will offer its users more options and capabilities in using DeSmuMe </div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-550984640814358358",
    "slug": "2011-encounter-a-pokemon-with-dream-wolrd-ability-in-nu-358358",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "encounter a pokemon with dream wolrd ability in nuvema town working on desmume",
    "published": "2011-05-26T13:57:00Z",
    "updated": "2011-10-31T16:15:18.602Z",
    "year": 2011,
    "dateFormatted": "May 26, 2011",
    "categories": [
      "Desmume",
      "Pokemon",
      "Action Replay"
    ],
    "excerpt": "i made this video out you actually curiosity and even i was surprised that it did work on desmume, I do apologize for the run on sentences on the video. i made it on rush this is my actual test run if the code is working...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 1,
    "comments": [
      {
        "author": "Anonymous",
        "published": "2011-07-16T20:40:34.279Z",
        "dateFormatted": "Jul 17, 2011",
        "text": "Hi Check out my blog about pokemon:  www.justinthepokemomexpert.blogspot.com\n\nThanks."
      }
    ],
    "wordCount": 169,
    "readingTime": "1 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\ni made this video out you actually curiosity and even i was surprised that it did work on desmume, I do apologize for the run on sentences on the video. i made it on rush <br />\n<br />\n<iframe allowfullscreen=\"\" frameborder=\"0\" height=\"257\" src=\"https://www.youtube.com/embed/Gvo8sbl-c88\" width=\"400\"></iframe><br />\n<br />\n<span class=\"\" id=\"feed_item_zdrJDIv8YQg_expanded\">this is  my  actual test run if the code is working. Ive gotten reports that the code  \"Encounter Dream World Pokemon\" found on the site is working on  emulators so i made some experiments using desmume<br />\nto use the code using desmume under<br />\nconfig-emulation setting-remove all the ticks in the dialog box <br />\n<br />\nthen plug-in the code,<br />\nonce  inside the characters bedroom press L+R to make the quantity of the  first two items in the characters bag as 600+ and 100 respectively <br />\n<br />\nnow reduce the first item's quantity to the national dex number of the pokemon of choice <br />\nand reduce the 2nd item's quantity to the desired level of pokemon you want <br />\nafter doing so exit your items menu<br />\n<br />\nfacing the wii in your room gently hold select and press the A button and that'it <br />\n<br />\n</span></div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-3186251480005548350",
    "slug": "2011-for-those-who-can-not-access-my-site-548350",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "for Those who can not Access my site",
    "published": "2011-05-22T02:20:00Z",
    "updated": "2011-12-13T06:31:55.211Z",
    "year": 2011,
    "dateFormatted": "May 22, 2011",
    "categories": [
      "PKM Code Depository  Update"
    ],
    "excerpt": "(update: the site is now on pkmcodedepo.net ) kindly check here http://www.downforeveryoneorjustme.com/ and tell me the results here now I have noticed that there was a faulty htaccess file from the previous site domain...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 160,
    "readingTime": "1 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n(update: the site is now on <a href=\"assets/blog/00000000000037363F000000_22.png\" target=\"_blank\" rel=\"noopener noreferrer\" target=\"_blank\">pkmcodedepo.net</a>)<br />\n<br />\nkindly check here<br />\n<a href=\"assets/blog/00000000000037363F000000_22.png\" target=\"_blank\" rel=\"noopener noreferrer\">http://www.downforeveryoneorjustme.com/</a><br />\n<br />\nand tell me the results here<br />\n<br />\nnow I have noticed that there was a faulty htaccess file from the previous site domain name<br />\npkmcodedepo.0fees.net<br />\nlet it be known to everyone that<br />\nyou just need to change the old domain to<br />\npkmcodedepo.iblogger.org<br />\nmake sure to clear your browser cache and  history, I highly suggest you use either Firefox or Google Chrome, Safari browsers also works<br />\nfor those who use internet explorer, make sure that you have the latest version of the web browser<br />\ncompatibility views of IE poses certain issue and let alone IE 8 and 6 for sure wont work <br />\nif you have ad block plus installed make sure to disable it for the website or at least certain pages you want to view<br />\n<br />\nthat's it for now, well be disabling some scripts today an also i'll try to make a video tutorial of migrating pokemon using Desmume <br />\n<br /></div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-5960208423554214839",
    "slug": "2011-be-safe-everyone-214839",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Be Safe Everyone",
    "published": "2011-03-11T09:44:00Z",
    "updated": "2011-05-05T13:10:41.514Z",
    "year": 2011,
    "dateFormatted": "Mar 11, 2011",
    "categories": [],
    "excerpt": "Japan was hit by an 8.9 magnitude quake, my heart goes to all the Japanese that this affected by the quake. we owe so much to them in terms of the games we playing right now... the tsunami is bound my home country, Phili...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 131,
    "readingTime": "1 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">Japan was hit by an 8.9 magnitude quake, my heart goes to all the Japanese that this affected by the quake. we owe so much to them in terms of the games we playing right now... <br />\n<br />\nthe tsunami is bound my home country, Philippines in about an hour..  Thailand in 30 mins... to the rest of the Asia pacific within a few hours... be safe guys...<br />\n<br />\nfor those who bombarding me with mails... please understand...  <br />\n<br />\nfor those who are problems to access the site <br />\nuse the alternative URL of page <span style=\"font-size: large;\"><a href=\"assets/blog/00000000000037363F000000_22.png\" target=\"_blank\" rel=\"noopener noreferrer\">CLICK HERE: http://pkmcodedepo.0fees.net/</a></span><br />\n<br />\n<span style=\"font-size: large;\"><span style=\"font-size: small;\">i<span style=\"font-size: x-small;\">m challenged in terms of connectivity... as well as cnn if your watching the tv ... i'll try to answer your mails in 24 hours.... my facebook page take up 5 mins to load (imagine that )</span></span> </span></div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-664589254208991850",
    "slug": "2011-happy-new-year-everyone-here-are-some-news-if-you--991850",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Happy New Year Everyone!!!, here are some NEWS if you don’t like jumping around Pokémon Sites and introducing 2 new pages on my site",
    "published": "2011-01-02T03:20:00Z",
    "updated": "2012-01-31T05:36:06.378Z",
    "year": 2011,
    "dateFormatted": "Jan 2, 2011",
    "categories": [
      "Pokemon",
      "PKM Code Depository  Update"
    ],
    "excerpt": "It has been a great first year for the website and belive or not i myself am shock that i was able to manage this site for the rest of the world for the past year. any ways let’s get down to bossiness everyone. with the...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 680,
    "readingTime": "4 min read",
    "content": "It has been a great first year for the website and belive or not i myself am shock that i was able to manage this site for the rest of the world for the past year.<br />\nany ways let’s get down to bossiness everyone. with the release of pocket monster black and white it’s only a matter of time when the american version of the game will be released and about a few days ago it has been confirmed that on march 06,2011 will be the date that us will meet pokémon black and white. for full reading follow this link on bulbapedia<br />\n<a href=\"http://bulbanews.bulbagarden.net/wiki/American_Black_and_White_release_date_announced\">http://bulbanews.bulbagarden.net/wiki/American_Black_and_White_release_date_announced</a><br />\n<br />\nAs for the european version of the game a final date is yet to confirmed… i say lads just wait for a few days im pretty sure it will out.<br />\n<iframe class=\"youtube-player\" frameborder=\"0\" height=\"283\" src=\"http://www.youtube.com/embed/yXAiE3z4ao4\" title=\"YouTube video player\" type=\"text/html\" width=\"450\"></iframe><br />\nWith this information confirmed, the next question will be what would the us/english romanization of the japanese terms/ names that is realted to pokémon black and white: with so many avid fans of ththe game who keeps looking leaked images from some really good unnamed resources so far here are the things that are confirmed so far…<br />\n<br />\nisshu=\"<b\"><b>UNOVA</b>\"</b\"><br />\n<table border=\"1\" cellpadding=\"0\" cellspacing=\"0\"><tbody>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>Dex number</b></td>    <td valign=\"top\" width=\"160\"><br />\n<b>Confimed/rumored us name</b></td>    <td valign=\"top\" width=\"160\"><br />\n<b>Specie</b></td>    <td valign=\"top\" width=\"160\"><br />\n<b>Ability </b></td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#495</b></td>    <td valign=\"top\" width=\"160\"><br />\nSnivy</td>    <td valign=\"top\" width=\"160\"><br />\nGrass snake pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nOvergrow</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#498</b></td>    <td valign=\"top\" width=\"160\"><br />\nTepig</td>    <td valign=\"top\" width=\"160\"><br />\nFire pig pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nBlaze</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#501</b></td>    <td valign=\"top\" width=\"160\"><br />\nOshawott</td>    <td valign=\"top\" width=\"160\"><br />\nSea otter pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nTorrent</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#511</b></td>    <td valign=\"top\" width=\"160\"><br />\nPansage</td>    <td valign=\"top\" width=\"160\"><br />\nUnkown</td>    <td valign=\"top\" width=\"160\"><br />\nGluttony</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#513</b></td>    <td valign=\"top\" width=\"160\"><br />\nPansear</td>    <td valign=\"top\" width=\"160\"><br />\nUnkown</td>    <td valign=\"top\" width=\"160\"><br />\nGluttony</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#515</b></td>    <td valign=\"top\" width=\"160\"><br />\nPanpour</td>    <td valign=\"top\" width=\"160\"><br />\nUnkown</td>    <td valign=\"top\" width=\"160\"><br />\nGluttony</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#517</b></td>    <td valign=\"top\" width=\"160\"><br />\nMunna</td>    <td valign=\"top\" width=\"160\"><br />\nDream eater pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nForewarn or synchronize</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#519</b></td>    <td valign=\"top\" width=\"160\"><br />\nPidove</td>    <td valign=\"top\" width=\"160\"><br />\nTiny pigeon pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nBig pecks or super luck</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#522</b></td>    <td valign=\"top\" width=\"160\"><br />\nBlitzle</td>    <td valign=\"top\" width=\"160\"><br />\nElectrified pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nLightningrod or motor drive</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#526</b></td>    <td valign=\"top\" width=\"160\"><br />\nGigalith</td>    <td valign=\"top\" width=\"160\"><br />\nCompressed pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nSturdy</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#551</b></td>    <td valign=\"top\" width=\"160\"><br />\nSandile</td>    <td valign=\"top\" width=\"160\"><br />\nDesert croc pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nIntimidate or moxie</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#555</b></td>    <td valign=\"top\" width=\"160\"><br />\nDarmanitan</td>    <td valign=\"top\" width=\"160\"><br />\nBlazing pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nSheer force<br />\ndaruma modes translation still needs to be confirmed </td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#570</b></td>    <td valign=\"top\" width=\"160\"><br />\nZorua</td>    <td valign=\"top\" width=\"160\"><br />\nTricky fox pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nIllusion</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#571</b></td>    <td valign=\"top\" width=\"160\"><br />\nZoroark</td>    <td valign=\"top\" width=\"160\"><br />\nIllusion fox pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nIllusion</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#572</b></td>    <td valign=\"top\" width=\"160\"><br />\nMinccino</td>    <td valign=\"top\" width=\"160\"><br />\nChinchilla pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nCute charm or technician</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#599</b></td>    <td valign=\"top\" width=\"160\"><br />\nKlink</td>    <td valign=\"top\" width=\"160\"><br />\nGear pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nPlus or minus</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#643</b></td>    <td valign=\"top\" width=\"160\"><br />\nReshiram</td>    <td valign=\"top\" width=\"160\"><br />\nVast white pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nTurboblaze</td>   </tr>\n<tr>    <td valign=\"top\" width=\"97\"><br />\n<b>#644</b></td>    <td valign=\"top\" width=\"160\"><br />\nZekrom</td>    <td valign=\"top\" width=\"160\"><br />\nDeep black pokemon</td>    <td valign=\"top\" width=\"160\"><br />\nTeravolt</td>   </tr>\n</tbody> </table>For a more detailed discussion and information check pokejungle.net :<br />\nclick thelink here<br />\n<a href=\"http://pokejungle.net/bw-pages/english-names/\">http://pokejungle.net/bw-pages/english-names/</a><br />\nNow let us try to look at some rumors and suspicion about the third plasma dragon , by the looks of it there is a 70/30 chance that kyurem ,the third plasma dragon pokémon, might be the 3<sup>rd</sup> game version mascot and there is a 60/40 chance that kyurem may have other forms aside from it’s a dragon/ice unique type of combination, (my forecast would be that it won’t only have an alternate form but rather might have several other forms such as pure dragon), next, its also highly probable that kyurem wont retain its japanese name. though its is good to note that the rom in zekrom and ram in reshiram and rem and kyurem are actually terms in computer related topics<br />\nhere is the current entry on bulbapedia:<br />\n<br />\n<a href=\"http://bulbapedia.bulbagarden.net/wiki/Kyurem\">http://bulbapedia.bulbagarden.net/wiki/Kyurem</a><br />\nThe translation project of kaarasu and kazowar enters to a final stage and was declared complete on prooejct pokémon.org . the version 7 of the translation won t cover direct english term counter parts such as the ter isshu remains the same. form more information of the translation project go here:<br />\n<a href=\"http://projectpokemon.org/forums/showthread.php?11746-Pokmon-Black-and-White-Translation-Project-v3-%28Project-is-complete%21%29\">http://projectpokemon.org/forums/showthread.php?11746-Pokmon-Black-and-White-Translation-Project-v3-%28Project-is-complete!%29</a><br />\nFor the 4<sup>th</sup> thread of the translation project look here:<br />\n<a href=\"http://projectpokemon.org/forums/showthread.php?12665-Pokmon-Black-and-White-Translation-Project-v4-Revenge-of-the-Translation-%28read-first-3-posts%29\">http://projectpokemon.org/forums/showthread.php?12665-Pokmon-Black-and-White-Translation-Project-v4-Revenge-of-the-Translation-%28read-first-3-posts%29</a><br />\n<br />\nas for my man site PKM Code Depository: In case you have not yet took your for this year, notice that my I now have an htm frame for my blogs spot page check it out  as some of theprogramming portion of the source code here will the future composition of my site:  <a href=\"http://faospark.webs.com/Faospark_Blogframe.htm\">http://faospark.webs.com/Faospark_Blogframe.htm</a><br />\nnext would be the toolskit section, this replaced the old forum section, I have dropped my dreams of pursuing a forun since i find my market to be very specific, this page is still under development however in the near future this page would be dedicate for my affiliation page for Pokemon Site LIke what we have now click to view the beat page: <span id=\"goog_1842909315\"></span><span id=\"goog_1842909316\"></span><a href=\"assets/blog/00000000000037363F000000_22.png\" target=\"_blank\" rel=\"noopener noreferrer\"></a><a href=\"http://faospark.webs.com/Faospark_ToolsKit.htm\">http://faospark.webs.com/Faospark_ToolsKit.htm</a><br />\n<br />\nanother thing the homepage now utilizes my blog feed in this way you book mark and subsribe to my site update as easy a click of a mouse"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-7811079553536361787",
    "slug": "2010-ok-done-361787",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "OK DOne",
    "published": "2010-12-12T06:27:00Z",
    "updated": "2010-12-13T02:39:30.882Z",
    "year": 2010,
    "dateFormatted": "Dec 12, 2010",
    "categories": [],
    "excerpt": "its kind say that on the day of my upload of my new lay out I had some problems signing in on webs.com heheh... I might be delayed for a day but oh well. Its completely fine.. just please bear with me guys... ..this was...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 55,
    "readingTime": "1 min read",
    "content": "its kind say that on the day of my upload of my new lay out I had some problems signing in on webs.com heheh... I might be delayed for a day but oh well. Its completely fine.. just please bear with me guys...<br />\n ..this was yesterday<br />\nwell today the site is up and working fine"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-5762394157947522848",
    "slug": "2010-turning-1-522848",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Turning 1...",
    "published": "2010-11-28T04:39:00Z",
    "updated": "2010-12-16T04:55:14.811Z",
    "year": 2010,
    "dateFormatted": "Nov 28, 2010",
    "categories": [],
    "excerpt": "December 2010 marks the 1st year anniversary of faospark.webs.com its been a year now since out of my boredom in life bought out probably one of my best creative works to date... that is in the context of my designs. The...",
    "thumbnail": "assets/blog/bannernews.png",
    "imageCount": 1,
    "commentCount": 1,
    "comments": [
      {
        "author": "Travis",
        "published": "2010-12-14T19:37:00.806Z",
        "dateFormatted": "Dec 15, 2010",
        "text": "Congrats mate,Keep up the good work"
      }
    ],
    "wordCount": 693,
    "readingTime": "4 min read",
    "content": "December 2010 marks the  1st year anniversary of faospark.webs.com<br />\nits been a year now since out of my boredom in life bought out probably one of my best creative works to date... that is in the context of my designs. The site remains to be on the free domain of webs.com.  And yup a surprise twit of lay out... I uploaded a few days ago my base layout but the more recent blue and navy looks is the final layout. In a few months the site could assuming a different domain name.  I'm crossing my fingers for it still tough but before I forget let me first outline to you what the site has achieved so far  in terms of particular aspects <br />\n<a href=\"assets/blog/bannernews.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" height=\"154\" src=\"assets/blog/bannernews.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/bannernews.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a><br />\nWebsite review scores:<br />\nfrom the very first review that was cast by Toby (admin of the forums of webs.com) that was 7, I was able to pull off quite stronger scores after that. www. sillysection.com gave the site a perfect score 5/5 as well as regalreviews.webs.com 10/10, the site was the first to have a perfect score that is on free domain on webs.com on both sites. the site admin of gamingtimenow.com gave a strong 9.8/10. Ukdevils.webs.com also gave positive reviews. Link-assistant.com reviewers gave the site ans average of 9.92/10 . this inspires me to improve the site even more despite of the obvious undertaking of  a free domain site<br />\n<br />\nSearch engine visibility:<br />\nit should be known to everyone that being search-able to google and yahoo or even bing is almost as tough as a corundum to get. Im happy to report that the site is one of the few that is able to penetrate such predicament. key terms of pokemon pokemon heartgold soulsilver and platinum code never fails to index the site at the top 6 pages of the search engine. Pokemon Black and White codes is the latest key term that propelled the site to its status of rank 2 first page result on Google. I have to say the it is quite  a hefty  work on trying to bring the to public simple access to my website using search engines. Next year I know would be a different story but I am ready to take on the challenge<br />\n<br />\nGlobal Connectivity:<br />\nthough majority of my site visitors are from the Americas. I am very much Happy to report that the site crossed the Borders of Language variability. Since Pokemon Black and White was released. the  website has had visitors from the far,middle and souteast asia. as well some parts of europe and australia. From the bottom of my heart everyone \"thank you, Maraming Salamat po,<span class=\"short_text\" id=\"result_box\" lang=\"zh-CN\"><span title=\"\">谢谢,</span></span><span class=\"short_text\" id=\"result_box\" lang=\"id\"><span  title=\"\">terima kasih,</span></span><span class=\"short_text\" id=\"result_box\" lang=\"pl\"><span title=\"\">dziękuję,</span></span><span class=\"short_text\" id=\"result_box\" lang=\"pt\"><span  title=\"\">obrigado,</span></span><span class=\"short_text\" id=\"result_box\" lang=\"tr\"><span title=\"\">teşekkür ederim,</span></span><span class=\"short_text\" id=\"result_box\" lang=\"ja\"><span title=\"\">ありがとう,</span></span><span class=\"short_text\" id=\"result_box\" lang=\"es\"><span title=\"\">gracias</span></span> ). Before I usually get 500 unique id visits a week, now I get around 2000 to 2500+ . My bandwidth can be exhausted in a manner of 4 days alone hehehehe.<br />\n<br />\nCode Procurement:<br />\nIt could be my site  that  has the largest number of codes indexed to its content. But let me tell everyone that the credit must be given to the people of GBAtemp and ProjectPokemon, without their tenacity to make codes my site wont be visible to the world wide web.<br />\n<br />\n12 months, 5 games, 156 new Pokemon  and new avenues to venture... faospark.webs.com will end this year strong and hopefully will have many more years to come . ...<br />\n<br />\n<br />\n<div class=\"MsoNormal\">addendum </div><div class=\"MsoNormal\">Cutting down some features on the site,… and some new thing to see</div><div class=\"MsoNormal\"><br />\n</div><div class=\"MsoNormal\">well there some thing on the site that  I’ll be axing out, first up is the meebo bar in the homepage. After some timeof thinking I have concluded that this feature of webs is not necessary for my site since I can compensate using facebook connect or goolge friend connect whether of which I’ll be utilizing you have wait for the new site layout on the 11<sup>th</sup> . next , the forums section will be shutdown for the time being. I have decided tha my site does not need a forum section of its own at this point in time… maybe if soon  but not now. Ill be introducing an Iframe page as well as search page… </div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-1910652521688908642",
    "slug": "2010-pokemon-platinum-action-replay-us-codes-a-look-bac-908642",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Pokemon Platinum Action Replay US Codes (a look back )",
    "published": "2010-11-28T02:54:00Z",
    "updated": "2012-01-30T16:55:40.121Z",
    "year": 2010,
    "dateFormatted": "Nov 28, 2010",
    "categories": [],
    "excerpt": "A look back to the page a look back to the codes that motivated me to start my own website. faospark.webs.com was the very fist domain name of pkcmodedepo.net a site that is dedicated to seek all action replay codes for...",
    "thumbnail": "assets/blog/800px-Platinum-logo.png",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "wordCount": 516,
    "readingTime": "3 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<br />\n<a href=\"assets/blog/800px-Platinum-logo.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"174\" src=\"assets/blog/800px-Platinum-logo.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/800px-Platinum-logo.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"320\" /></a>A look back  to the page a look back to the codes that motivated me to start my own website. faospark.webs.com was the very fist domain name of <a href=\"assets/blog/00000000000037363F000000_22.png\" target=\"_blank\" rel=\"noopener noreferrer\" target=\"_blank\">pkcmodedepo.net </a><br />\na site that is dedicated to seek all action replay codes for Pokemon Platinum, and eventually when pokemon Hear tGold and Soul Silver came out I started to expand it slowly but surely <br /><br />I must admit that by not stretch of the imagination that i was able really finished all that i had in mind, at the time i was working as a research assistant on a health/medical fied related office. but good enough i was able to build large enough data base of codes. bellow is the partial list , visit pkmcodedepo.net if you want the full array of codes you want to look at <br /><span style=\"font-size: large;\"><br />Links Updated</span><br />\n<span id=\"goog_451088073\"></span><span id=\"goog_451088074\"></span><a href=\"assets/blog/00000000000037363F000000_22.png\" target=\"_blank\" rel=\"noopener noreferrer\"></a><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Segoe UI',Geneva,sans-serif; font-size: small;\"><span class=\"Apple-style-span\" style=\"font-size: 12px;\"></span></span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Segoe UI',Geneva,sans-serif; font-size: small;\"><span class=\"Apple-style-span\" style=\"font-size: 12px;\"><a href=\"http://pkmcodedepo.net/main/codes/platinum-adventure-codes.htm\" target=\"_blank\">Pokemon Platinum Game Adventure codes</a> </span></span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Segoe UI',Geneva,sans-serif; font-size: small;\"><span class=\"Apple-style-span\" style=\"font-size: 12px;\"><a href=\"http://pkmcodedepo.net/main/codes/platinum-item-and-encounter-codes.htm\" target=\"_blank\">Pokemon Platinum Action Replay Item and Encounter Codes</a></span></span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Segoe UI',Geneva,sans-serif; font-size: small;\"><span class=\"Apple-style-span\" style=\"font-size: 12px;\"><a href=\"http://pkmcodedepo.net/main/codes/platinum-event-codes.htm\" target=\"_blank\">Pokemon Platinum Event codes</a></span></span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Segoe UI',Geneva,sans-serif; font-size: small;\"><span class=\"Apple-style-span\" style=\"font-size: 12px;\"><br /></span></span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Segoe UI',Geneva,sans-serif; font-size: small;\">a look back to the codes that motivated me to make Pokemon Code Depository(faospark.webs.com)</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Segoe UI',Geneva,sans-serif; font-size: small;\"><span class=\"Apple-style-span\" style=\"font-size: 12px;\"></span></span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Segoe UI',Geneva,sans-serif; font-size: small;\"><span class=\"Apple-style-span\" style=\"font-size: 12px;\">GAC 1. Game Play Time 0:00:00 [Press Select]<br />GAC 2. Game speed, Movement &amp; Camera Angle Codes<br />GAC 3. Repel Effect Step Modifier<br />GAC 4. Poketch Codes<br />GAC 5. Infinite PokeRadar and VsSeeker<br />GAC 6. 100% Catch Rate<br />GAC 7. Stat Bypass Codes<br />GAC 8. Daycare/Breeding/Egg Codes<br />GAC 9. TM and HM  Special Codes<br />GAC 10. Wheather Modifier<br />GAC 11. US Platinum IV Check<br />GAC 12. Wild Pokemon Modifier<br />GAC 13. Music Modifier<br />GAC 14. Obtain Platinum Flag UnderGround<br />GAC 15. Unlock All Items To Buy in Villa<br />GAC 16. Contest Codes<br />GAC 17. Safari Codes<br />GAC 18. Fight Area / Battle Tower Codes<br />GAC 19. Honey Tree Codes<br />GAC 20. Minning Museum Codes<br />GAC 21. Cloning Codes<br />GAC 22. Pokemon Always Holding Item Codes<br />GAC 23. Reach Giratina's Room in 2 rooms<br />GAC 24. Always Shiny Badges<br />GAC 25. Walls do Not Crumble<br />GAC 26. Text Speed<br />IBC 1. Instant Kill opponent [Press Select]<br />IBC 2. Instant Kill 2nd opponent in Pair battles [Press Start]<br />          (Works With Instant Kill Codes)<br />IBC 3. No Status Change<br />IBC 4. In Battle  HP Codes<br />IBC 5. Opponent HP MOdifier Instant kills<br />IBC 6. In Battle PP ccodes<br />IBC 7. In Battle Status Codes<br />IBC 8. After Battle Exp Multiplier<br />IBC 9. Wild Pokemon Encountered Max IV<br />IBC 10. Run From Battle<br />KIE 1. Azure Flute<br />KIE 2. Manaphy Egg<br />KIE 3. Member Pass<br />KIE 4. Oak's letter<br />KIE 5. Secret Key<br />KIE 6. Toy R Us Regigas Event<br />KIE 7. Rebattle the Legendary Birds<br />KIE 8. Spiritomb Codes<br />KIE 9. Rebattle Legendary Pokemon Codes (Credits to KaZowar)<br /><br />IBC 11. Shiny Encounter<br />IBC 12. Pokerus Code<br />IBC 13. Rebattle/ Ignore Trainers Codes<br />BC 1. All Healing Items [Press L+R]<br />BC 2. All TMs [Press L+R] V1 and V2<br />BC 3. 99 of TM17 [Press X to Activate]<br />BC 4. 995 of all Pokeballs [Press L+R]<br />BC 5. Have all Berries<br />BC 6. Have all Battle stat Boosters [Press L+R]<br />BC 7. Have all Mail [Press L+R]<br />BC 8. Pokemon Platinum Adventure Item modifier[Press L+R](*)<br />BC 9. TM 17 Modifier Via Calculator(**)</span></span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Segoe UI',Geneva,sans-serif; font-size: small;\"><span class=\"Apple-style-span\" style=\"font-size: 12px;\"><br /></span></span><br />\n<br class=\"Apple-interchange-newline\" /></div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-9018108421835374484",
    "slug": "2010-pokemon-black-and-white-action-replay-codes-japane-374484",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Pokemon Black and White Action Replay Codes (JAPANESE !!!Updated 12/28/10)",
    "published": "2010-10-11T03:07:00Z",
    "updated": "2011-12-13T16:59:02.513Z",
    "year": 2010,
    "dateFormatted": "Oct 11, 2010",
    "categories": [],
    "excerpt": "Link Updated:To view the Pokemon Black and White Japanese codes click here Guys this is for the japanese games... so do no rant on me if the codes wont work on your EU or US games!!! \\ refer to this page for the US/EU co...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 88,
    "comments": [
      {
        "author": "Anonymous",
        "published": "2011-03-07T04:24:14.048Z",
        "dateFormatted": "Mar 7, 2011",
        "text": "For US Version sorry to mention that on previous post"
      },
      {
        "author": "faospark",
        "published": "2011-01-25T18:22:29.665Z",
        "dateFormatted": "Jan 26, 2011",
        "text": "there are various programs such as pokesave, pokegen and mary more....more recently the poksetock project remerged and has the ability to inject pokemon on the high link forest"
      },
      {
        "author": "faospark",
        "published": "2010-12-19T04:01:17.503Z",
        "dateFormatted": "Dec 19, 2010",
        "text": "what d yo mean by ability code?"
      },
      {
        "author": "Anonymous",
        "published": "2011-01-23T02:01:30.792Z",
        "dateFormatted": "Jan 23, 2011",
        "text": "the move modifier works \n what you do is go to your pokemon select the one u what modified then go to its move screen where u can select a move and switch places with another move well you press a on whichever move u want the use the directional buttons left or right and the move will be modified (note that it will not skip 16 or 11 moves or whatever it says)"
      },
      {
        "author": "faospark",
        "published": "2011-01-26T00:30:35.682Z",
        "dateFormatted": "Jan 26, 2011",
        "text": "any ways ... the best alternative guys is to use pokesav or pokegen or if your japanese use pokestock to view the hidden values of your pokemon"
      },
      {
        "author": "dwight",
        "published": "2010-10-23T21:39:46.844Z",
        "dateFormatted": "Oct 24, 2010",
        "text": "where are the codes at?"
      },
      {
        "author": "faospark",
        "published": "2011-01-01T13:23:18.921Z",
        "dateFormatted": "Jan 1, 2011",
        "text": "they falll under the healing/vitamin items... they all have retained their hex value from the previous games any ways here they are\n11= Potion\n12= Antodote\n13= Burn Heal\n14= Ice Heal\n15= Awakening\n16= Parlyz Heal\n17= Full Restore\n18= Max Potion\n19= Hyper Potion\n1A= Super Potion\n1B= Full Heal\n1C= Revive\n1D= Max Revive\n1E= Fresh Water\n1F= Soda Pop\n20= Lemonade\n21= Moomoo Milk\n22= Energy Powder\n23= Energy Root\n24= Heal Powder\n25= Revive Herb\n26= Ether\n27= Max Ether\n28= Elixir\n29= Max Elixir\n2A= Lava Cookie\n2B= Berry Juice\n2C= Sacred Ash\n2D= Hp Up\n2E= Protien\n2F= Iron\n30= Carbos\n31= Calcium\n32= Rare Candy\n33= Pp Up\n34= Zinc\n35= PP Max\n36= Old Gateau"
      },
      {
        "author": "Anonymous",
        "published": "2010-12-28T21:05:08.346Z",
        "dateFormatted": "Dec 29, 2010",
        "text": "move modifier not working..."
      },
      {
        "author": "Unknown",
        "published": "2011-03-16T03:15:11.798Z",
        "dateFormatted": "Mar 16, 2011",
        "text": "Um that's dumb wrong, Zoroark and Zorua are not legendaries. Neither is Volcarona. Cobalion, Terrakion, and Verizion along with Tornadus and Thundurus are the lower tier legendaries in this region..."
      },
      {
        "author": "Tedi Portuano",
        "published": "2011-08-03T03:10:13.399Z",
        "dateFormatted": "Aug 3, 2011",
        "text": "how do I obtain genesect?"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-16T15:56:44.485Z",
        "dateFormatted": "Mar 16, 2011",
        "text": "Hey can you give a ar code for wild pokemon has max stats and ar code all ribbons"
      },
      {
        "author": "Anonymous",
        "published": "2010-12-21T19:22:00.851Z",
        "dateFormatted": "Dec 22, 2010",
        "text": "an ability modifier for pokemon black doesnt exist ?"
      },
      {
        "author": "Anonymous",
        "published": "2011-01-21T07:10:19.980Z",
        "dateFormatted": "Jan 21, 2011",
        "text": "How do I get the Max BP code to work?\n\nAlso the View EV/IV code is not working for me. Move modifier does work."
      },
      {
        "author": "faospark",
        "published": "2011-01-26T00:29:13.341Z",
        "dateFormatted": "Jan 26, 2011",
        "text": "the first version actually actually wokredon my DS... the updated version is actually intended for the updated version of firmwares"
      },
      {
        "author": "Anonymous",
        "published": "2011-01-25T20:49:27.433Z",
        "dateFormatted": "Jan 26, 2011",
        "text": "The View EV/IV code still freezes.  I've actually heard a lot of people who are using DeSmuME have problems with the View EV/IV code.  Have you tested this code and does it work for you faos?"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-18T04:11:26.043Z",
        "dateFormatted": "Mar 18, 2011",
        "text": "is there a code for 1 iv? I want low speed for gyro ball"
      },
      {
        "author": "Anonymous",
        "published": "2011-01-25T10:35:16.277Z",
        "dateFormatted": "Jan 25, 2011",
        "text": "Oh sorry by the way I have upgrading my Firmware.  The code still freezes.  Most of he other codes work fine for me.  Though the View IV/EV code definitely does not work."
      },
      {
        "author": "Anonymous",
        "published": "2011-03-13T07:08:10.492Z",
        "dateFormatted": "Mar 13, 2011",
        "text": "POKEMON NETIONAL DEX NUMBERS, AND NAMES :\n\nLegiondary Pokemon, And Starters.\n\n5th Generation :\n\nLengionardies.\n\n649. Genesect\n648. Meloetta\n647. Keldeo\n646. Kyurem\n645. Landorus\n644. Zekrom\n643. Reshiram\n571. Zoroark\n570. Zorua\n494. Victini\n\nStarters.\n\n501. Oshawott\n498. Tepig\n495. Snivy\n\n4th Generation :\n\nLegiondaries.\n\n493. Arceus\n492. Shaymin\n491. Darkrai\n490. Manaphy\n489. Phione\n488. Cresselia\n487. Giratina\n486. Regigigas\n484. Palkia\n483. Dialga\n482. Azelf\n481. Mesprit\n480. Uxie\n479. Rotom\n442. Spiritomb\n\n\nStarters.\n\n393. Piplup\n390. Chimchar\n387. Turtwig\n\n3rd Generation :\n\nLegiondary.\n\n386. Deoxys\n385. Jirachi\n384. Rayquaza\n383. Groudon\n382. Kyogre\n381. Latios\n380. Latias\n379. Registeel\n378. Regice\n377. Regirock\n\nStarters.\n\n258. Mudkip\n255. Torchic\n252. Treecko\n\n2nd Generation :\n\nLegiondaries.\n\n251. Celebi\n250. Ho-Oh\n249. Lugia\n245. Suicune\n244. Entei\n243. Raikou\n\nStarters.\n\n158. Totodile\n155. Cyndaquil\n152. Chikorita\n\n1st Generation :\n\nLegionardies.\n\n151. Mew\n146. Moltres\n145. Zapdos\n144. Articuno\n142. Aerodactyl\n139. Omastar\n131. Lapras\n130. Gyarados\n\nStarters.\n\n001. Bulbasaur\n004. Charmander\n007. Squirtle"
      },
      {
        "author": "Anonymous",
        "published": "2010-11-14T14:33:47.758Z",
        "dateFormatted": "Nov 14, 2010",
        "text": "where do i find the hg/ss items hex values? i can't find it anywhere :/"
      },
      {
        "author": "Slash_X",
        "published": "2010-12-14T18:27:07.264Z",
        "dateFormatted": "Dec 15, 2010",
        "text": "Yep,the hg/ss Items hex values list would be appreciated,and the Access Computer anywhere code doesn't work for some reason =/"
      },
      {
        "author": "Anonymous",
        "published": "2011-01-22T18:48:10.279Z",
        "dateFormatted": "Jan 23, 2011",
        "text": "Yes the View EV/IV code is not working.  When i put the code in, it causes the music of my game to freeze up and it wont let me open my inventory.  When I try with the status of my pokemon up it wont work."
      },
      {
        "author": "Anonymous",
        "published": "2011-01-01T12:20:46.149Z",
        "dateFormatted": "Jan 1, 2011",
        "text": "Where can i find all the item hex codes for black/white?"
      },
      {
        "author": "Anonymous",
        "published": "2010-12-31T14:21:52.491Z",
        "dateFormatted": "Dec 31, 2010",
        "text": "how do those max stat codes work?"
      },
      {
        "author": "faospark",
        "published": "2011-01-24T19:10:21.081Z",
        "dateFormatted": "Jan 25, 2011",
        "text": "have you read the note on the one hit code that it is still under research and development.. so far the reason why it is still posted that the actual offsets does work to give hackers an Idea how many hit points to give. the main problem is the game behaviour itself .. some where in the programming of the game is very different in regard the algorithmic effect of he hp computation... ill give everyone an update as soon as some finds a solution"
      },
      {
        "author": "Anonymous",
        "published": "2011-01-25T18:15:17.772Z",
        "dateFormatted": "Jan 26, 2011",
        "text": "Is there a code that will allow you to have a dream world ability pokemon without getting it from that stupid dream world?"
      },
      {
        "author": "Anonymous",
        "published": "2010-10-23T06:46:23.847Z",
        "dateFormatted": "Oct 23, 2010",
        "text": "please some one post ar codes for Move Modifier*!!!"
      },
      {
        "author": "Anonymous",
        "published": "2011-01-25T21:37:52.034Z",
        "dateFormatted": "Jan 26, 2011",
        "text": "By the way where are my mannors.  Thank you for all your help in advance =).  Much appreciated!"
      },
      {
        "author": "faospark",
        "published": "2010-12-16T00:02:00.884Z",
        "dateFormatted": "Dec 16, 2010",
        "text": "the hex values are now posted"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-16T13:38:21.630Z",
        "dateFormatted": "Mar 16, 2011",
        "text": "so many people not payin attention to the instructions/details of the codes <3"
      },
      {
        "author": "Anonymous",
        "published": "2010-10-24T19:20:47.806Z",
        "dateFormatted": "Oct 25, 2010",
        "text": "Does anyone know a Shiny code for Pokemon White"
      },
      {
        "author": "Anonymous",
        "published": "2011-02-28T20:38:54.684Z",
        "dateFormatted": "Mar 1, 2011",
        "text": "When it says \"Marking codes\" what do i have to do to mark that certain pokemon?"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-24T19:55:47.492Z",
        "dateFormatted": "Mar 25, 2011",
        "text": "does anyone wknow a code for having pokerus in pokemon black"
      },
      {
        "author": "faospark",
        "published": "2011-01-25T18:11:24.607Z",
        "dateFormatted": "Jan 26, 2011",
        "text": "ok retry the ev iv view codes... I have updated them"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-13T06:34:34.667Z",
        "dateFormatted": "Mar 13, 2011",
        "text": "does this work on dsi action replay to"
      },
      {
        "author": "Anonymous",
        "published": "2010-12-29T15:02:03.813Z",
        "dateFormatted": "Dec 29, 2010",
        "text": "tried on no$gba pokemon version black but is not working..."
      },
      {
        "author": "Anonymous",
        "published": "2011-01-01T13:27:24.214Z",
        "dateFormatted": "Jan 1, 2011",
        "text": "thx i somehow found it in other site, and \nView IV/EV in Status code bside the AR normally it should b tick or untick but in this case is \"?\"\nany idea?"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-06T12:21:21.306Z",
        "dateFormatted": "Mar 6, 2011",
        "text": ""
      },
      {
        "author": "Anonymous",
        "published": "2010-10-23T04:05:44.196Z",
        "dateFormatted": "Oct 23, 2010",
        "text": "Meloetta Event!! http://www.youtube.com/watch?v=tZ-QvnHFR\n\nPokemon Black ( L+R to activate, Replaces the first pokemon in your party)\n94000130 FCFF0000\nB2000024 00000000\nE00196C4 000000DC\nAD319FFB CD060000\nAE91573E F9F705F2\n4C1D3A87 F2DD06F4\n418A65E2 79901418\n66EC7814 54B0A583\n948004E7 AF1754B3\n6EB877B7 097557E2\n08BF80A3 E750E30B\n54ADFA8E 46A92FFB\n6640BEBB 0C036AF5\n1B6537CE DA6D7A41\n6098E429 50EE2BC6\nF41B92FF 6DE5ABB7\n41C1158F 29438D04\n61523A44 E6BBC079\n3C41BE30 7D14CD31\n6185794D D29DAA1C\n3FEC5401 6A3DD593\n9223CDEE 064B4093\nABEDA036 36455460\n9ADEC60B 9B3A38EE\n039A1368 77FC8D2C\nA3869D0E 2BF378AC\n39C29CC9 87323388\n0B5655F7 4BC42883\n76AABE4A 704C156D\n4A3BEECC F7CCCDCC\nD28BA123 00000000\nD2000000 00000000\n●▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬●\nPokemon White ( L+R to activate, Replaces the first pokemon in your party )\n94000130 FCFF0000\nB2000024 00000000\nE00196C4 000000DC\nAD319FFB CD060000\nAE91573E F9F705F2\n4C1D3A87 F2DD06F4\n418A65E2 79901418\n66EC7814 54B0A583\n948004E7 AF1754B3\n6EB877B7 097557E2\n08BF80A3 E750E30B\n54ADFA8E 46A92FFB\n6640BEBB 0C036AF5\n1B6537CE DA6D7A41\n6098E429 50EE2BC6\nF41B92FF 6DE5ABB7\n41C1158F 29438D04\n61523A44 E6BBC079\n3C41BE30 7D14CD31\n6185794D D29DAA1C\n3FEC5401 6A3DD593\n9223CDEE 064B4093\nABEDA036 36455460\n9ADEC60B 9B3A38EE\n039A1368 77FC8D2C\nA3869D0E 2BF378AC\n39C29CC9 87323388\n0B5655F7 4BC42883\n76AABE4A 704C156D\n4A3BEECC F7CCCDCC\nD28BA123 00000000\nD2000000 00000000"
      },
      {
        "author": "faospark",
        "published": "2011-03-16T04:49:51.721Z",
        "dateFormatted": "Mar 16, 2011",
        "text": "dont fight over it"
      },
      {
        "author": "Anonymous",
        "published": "2010-12-29T19:46:45.829Z",
        "dateFormatted": "Dec 30, 2010",
        "text": "lol i dunno y the code sometime work sometime doesn't sry for the earlier mistake"
      },
      {
        "author": "faospark",
        "published": "2010-10-24T02:07:35.763Z",
        "dateFormatted": "Oct 24, 2010",
        "text": "ok I made the link bigger... just below the title"
      },
      {
        "author": "Anonymous",
        "published": "2011-01-01T13:16:14.820Z",
        "dateFormatted": "Jan 1, 2011",
        "text": "But there are some items which cannot b found there such as full restore,zinc... etc"
      },
      {
        "author": "Ekalb",
        "published": "2011-03-05T15:06:57.604Z",
        "dateFormatted": "Mar 5, 2011",
        "text": "Please, make a move modifier for the USA version of pkmn white \nif you could, you would be better than an industry of cheat codes such as codejunkies"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-23T08:01:09.891Z",
        "dateFormatted": "Mar 23, 2011",
        "text": "i cant figure out how to make my action replay load my black version any ideas???"
      },
      {
        "author": "faospark",
        "published": "2011-01-01T13:37:05.785Z",
        "dateFormatted": "Jan 1, 2011",
        "text": "you just have to press the buttons as indicated, but before you do that view first the status of your chosen pokemon"
      },
      {
        "author": "Anonymous",
        "published": "2011-01-24T06:26:33.997Z",
        "dateFormatted": "Jan 24, 2011",
        "text": "i'm having trouble with a one hit kill ar code i think it's posted on another site. it just simply seems to move the health meter in the opposite direction to the correct value\n\nand i'm having problems with your enemy has 1 hp ar code. it doesn't do anything to the opposing pokemon, but it seems that it's actually taking one or two of the pokemon in my party down to 1 hp for the duration of the battle, and then putting them back up to regular health at the end. it's weird. help please :)"
      },
      {
        "author": "Pre Order Pokemon White",
        "published": "2011-01-19T12:14:39.446Z",
        "dateFormatted": "Jan 19, 2011",
        "text": "Awesome, thanks for sharing these man"
      },
      {
        "author": "faospark",
        "published": "2010-12-29T22:46:40.611Z",
        "dateFormatted": "Dec 30, 2010",
        "text": "ok ill double check the move modifier for black.... the marking codes are simple go to your pc  then mark your desired pokemon to be modified using the appropriate marking code"
      },
      {
        "author": "faospark",
        "published": "2010-10-23T13:37:01.529Z",
        "dateFormatted": "Oct 23, 2010",
        "text": "I think there is  move modifier already posted somewhere on my site"
      },
      {
        "author": "faospark",
        "published": "2011-01-01T12:44:19.816Z",
        "dateFormatted": "Jan 1, 2011",
        "text": "@ first anonymous: max stat codes work in the in the context that it over writes the RAM of the game however it wont render a 999 stat as most would expect. this would also render the illegality of the pokemon of IVs are manipulated therefore its ones persons choice to utiize the code... it pretty simple to use just go to PC and mark the pokemon of choice to be modified\n@ second Anonymous: its on my site follow the link"
      },
      {
        "author": "faospark",
        "published": "2010-12-29T11:13:41.226Z",
        "dateFormatted": "Dec 29, 2010",
        "text": "i suppose it does work in No$. have You tried?"
      },
      {
        "author": "Anonymous",
        "published": "2010-10-25T02:14:18.786Z",
        "dateFormatted": "Oct 25, 2010",
        "text": "Computer Anywhere Code Def. Crashed My Damn Game and It Wont Work Anymore :/ That Joint Wouldve Been Dope Had It Been Successful"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-07T04:22:48.487Z",
        "dateFormatted": "Mar 7, 2011",
        "text": "umm anyone know where to get a code for US that puts Dream World Abilities instead ? plz and ty"
      },
      {
        "author": "faospark",
        "published": "2011-03-06T16:49:53.435Z",
        "dateFormatted": "Mar 7, 2011",
        "text": "let that comment delete be a warning"
      },
      {
        "author": "faospark",
        "published": "2011-03-23T12:21:30.068Z",
        "dateFormatted": "Mar 23, 2011",
        "text": "because the codes here are for the Japanese version of the Games"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-06T00:22:17.666Z",
        "dateFormatted": "Mar 6, 2011",
        "text": "I am having issues saving my game, I have found several save game coeds but none work! I am using NO$GBA and have the EU version of pokemon white. Someone please help I am tired of restarting!"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-06T03:59:36.313Z",
        "dateFormatted": "Mar 6, 2011",
        "text": "hey how do u mark pokemon into the pc to get max ev???"
      },
      {
        "author": "Anonymous",
        "published": "2010-12-29T19:31:23.556Z",
        "dateFormatted": "Dec 30, 2010",
        "text": "how do the marking codes work?"
      },
      {
        "author": "Anonymous",
        "published": "2011-01-25T10:01:44.237Z",
        "dateFormatted": "Jan 25, 2011",
        "text": "How would I go abouts updating my Firmware and for what exactly?"
      },
      {
        "author": "Duane Seigler",
        "published": "2011-03-06T23:49:02.514Z",
        "dateFormatted": "Mar 7, 2011",
        "text": "http://pokemonblackwhiteactionreplaycodes.blogspot.com/"
      },
      {
        "author": "Anonymous",
        "published": "2010-12-29T08:09:15.443Z",
        "dateFormatted": "Dec 29, 2010",
        "text": "...... how about no$gba"
      },
      {
        "author": "Unknown",
        "published": "2010-12-19T01:43:29.257Z",
        "dateFormatted": "Dec 19, 2010",
        "text": "Is their an ability code?"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-19T17:20:57.733Z",
        "dateFormatted": "Mar 20, 2011",
        "text": "the ar freezez when i use white with it WHY!!!"
      },
      {
        "author": "faospark",
        "published": "2011-01-23T02:31:08.980Z",
        "dateFormatted": "Jan 23, 2011",
        "text": "Have you updated your firmwares?"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-19T16:20:36.771Z",
        "dateFormatted": "Mar 20, 2011",
        "text": "Hey do u happend to have a code that can make pokemon learn any move for pokemon white version if u do hit me up on skype pervysage90 or at facebook Rickyloks50@yahoo.com or on aim shikamaru011...... let me know what other cheat codes u might have"
      },
      {
        "author": "faospark",
        "published": "2010-12-28T22:04:08.862Z",
        "dateFormatted": "Dec 29, 2010",
        "text": "its tested with desmume technology and to on both versions of the game it works"
      },
      {
        "author": "Anonymous",
        "published": "2011-01-01T14:43:20.125Z",
        "dateFormatted": "Jan 1, 2011",
        "text": "it wont let me tick on the box to start the code"
      },
      {
        "author": "Taha Khan",
        "published": "2011-08-16T08:33:38.718Z",
        "dateFormatted": "Aug 16, 2011",
        "text": "does any one knows  max elixr code for pokemon black ??"
      },
      {
        "author": "Anonymous",
        "published": "2011-02-21T00:24:09.021Z",
        "dateFormatted": "Feb 21, 2011",
        "text": "the pokemon generator code isnt working. i put the values in for the one i want but they wont spawn in wild"
      },
      {
        "author": "faospark",
        "published": "2011-01-25T18:22:29.665Z",
        "dateFormatted": "Jan 26, 2011",
        "text": "there are various programs such as pokesave, pokegen and mary more....more recently the poksetock project remerged and has the ability to inject pokemon on the high link forest"
      },
      {
        "author": "faospark",
        "published": "2010-12-19T04:01:17.503Z",
        "dateFormatted": "Dec 19, 2010",
        "text": "what d yo mean by ability code?"
      },
      {
        "author": "faospark",
        "published": "2011-01-26T00:30:35.682Z",
        "dateFormatted": "Jan 26, 2011",
        "text": "any ways ... the best alternative guys is to use pokesav or pokegen or if your japanese use pokestock to view the hidden values of your pokemon"
      },
      {
        "author": "faospark",
        "published": "2011-01-01T13:23:18.921Z",
        "dateFormatted": "Jan 1, 2011",
        "text": "they falll under the healing/vitamin items... they all have retained their hex value from the previous games any ways here they are\n11= Potion\n12= Antodote\n13= Burn Heal\n14= Ice Heal\n15= Awakening\n16= Parlyz Heal\n17= Full Restore\n18= Max Potion\n19= Hyper Potion\n1A= Super Potion\n1B= Full Heal\n1C= Revive\n1D= Max Revive\n1E= Fresh Water\n1F= Soda Pop\n20= Lemonade\n21= Moomoo Milk\n22= Energy Powder\n23= Energy Root\n24= Heal Powder\n25= Revive Herb\n26= Ether\n27= Max Ether\n28= Elixir\n29= Max Elixir\n2A= Lava Cookie\n2B= Berry Juice\n2C= Sacred Ash\n2D= Hp Up\n2E= Protien\n2F= Iron\n30= Carbos\n31= Calcium\n32= Rare Candy\n33= Pp Up\n34= Zinc\n35= PP Max\n36= Old Gateau"
      },
      {
        "author": "faospark",
        "published": "2011-01-26T00:29:13.341Z",
        "dateFormatted": "Jan 26, 2011",
        "text": "the first version actually actually wokredon my DS... the updated version is actually intended for the updated version of firmwares"
      },
      {
        "author": "faospark",
        "published": "2011-01-24T19:10:21.081Z",
        "dateFormatted": "Jan 25, 2011",
        "text": "have you read the note on the one hit code that it is still under research and development.. so far the reason why it is still posted that the actual offsets does work to give hackers an Idea how many hit points to give. the main problem is the game behaviour itself .. some where in the programming of the game is very different in regard the algorithmic effect of he hp computation... ill give everyone an update as soon as some finds a solution"
      },
      {
        "author": "faospark",
        "published": "2010-12-16T00:02:00.884Z",
        "dateFormatted": "Dec 16, 2010",
        "text": "the hex values are now posted"
      },
      {
        "author": "faospark",
        "published": "2011-01-25T18:11:24.607Z",
        "dateFormatted": "Jan 26, 2011",
        "text": "ok retry the ev iv view codes... I have updated them"
      },
      {
        "author": "faospark",
        "published": "2011-03-16T04:49:51.721Z",
        "dateFormatted": "Mar 16, 2011",
        "text": "dont fight over it"
      },
      {
        "author": "faospark",
        "published": "2010-10-24T02:07:35.763Z",
        "dateFormatted": "Oct 24, 2010",
        "text": "ok I made the link bigger... just below the title"
      },
      {
        "author": "faospark",
        "published": "2011-01-01T13:37:05.785Z",
        "dateFormatted": "Jan 1, 2011",
        "text": "you just have to press the buttons as indicated, but before you do that view first the status of your chosen pokemon"
      },
      {
        "author": "faospark",
        "published": "2010-12-29T22:46:40.611Z",
        "dateFormatted": "Dec 30, 2010",
        "text": "ok ill double check the move modifier for black.... the marking codes are simple go to your pc  then mark your desired pokemon to be modified using the appropriate marking code"
      },
      {
        "author": "faospark",
        "published": "2010-10-23T13:37:01.529Z",
        "dateFormatted": "Oct 23, 2010",
        "text": "I think there is  move modifier already posted somewhere on my site"
      },
      {
        "author": "faospark",
        "published": "2011-01-01T12:44:19.816Z",
        "dateFormatted": "Jan 1, 2011",
        "text": "@ first anonymous: max stat codes work in the in the context that it over writes the RAM of the game however it wont render a 999 stat as most would expect. this would also render the illegality of the pokemon of IVs are manipulated therefore its ones persons choice to utiize the code... it pretty simple to use just go to PC and mark the pokemon of choice to be modified\n@ second Anonymous: its on my site follow the link"
      },
      {
        "author": "faospark",
        "published": "2010-12-29T11:13:41.226Z",
        "dateFormatted": "Dec 29, 2010",
        "text": "i suppose it does work in No$. have You tried?"
      },
      {
        "author": "faospark",
        "published": "2011-03-06T16:49:53.435Z",
        "dateFormatted": "Mar 7, 2011",
        "text": "let that comment delete be a warning"
      },
      {
        "author": "faospark",
        "published": "2011-03-23T12:21:30.068Z",
        "dateFormatted": "Mar 23, 2011",
        "text": "because the codes here are for the Japanese version of the Games"
      },
      {
        "author": "faospark",
        "published": "2011-01-23T02:31:08.980Z",
        "dateFormatted": "Jan 23, 2011",
        "text": "Have you updated your firmwares?"
      },
      {
        "author": "faospark",
        "published": "2010-12-28T22:04:08.862Z",
        "dateFormatted": "Dec 29, 2010",
        "text": "its tested with desmume technology and to on both versions of the game it works"
      }
    ],
    "wordCount": 429,
    "readingTime": "3 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<a href=\"http://pkmcodedepo.net/main/codes/black-white-japan-codes.htm\" target=\"_blank\"><span class=\"Apple-style-span\" style=\"font-size: x-large;\">Link Updated:To view the Pokemon Black and White Japanese codes click here </span></a><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Guys this is for the japanese games... so do no rant on me if the codes wont work on your EU or US games!!! \\</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">refer to this page for the US/EU codes </span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><a href=\"http://faospark.blogspot.com/2011/03/pokemon-black-and-white-useu-version.html\" target=\"_blank\">http://faospark.blogspot.com/2011/03/pokemon-black-and-white-useu-version.html</a></span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Added the View Codes Today <br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Pokémon Black</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\nGame ID: RBJ B39DB08A</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">List of codes </span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: small;\"><span class=\"Apple-style-span\" style=\"font-size: 12px;\"> </span></span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Game Time = 00:00</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Game Time = 999:59</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Poke$ / Money  (L+R)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Gender Modifier</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Make sure you load this code and save for permanent effect</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Boy</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Girl</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Disable edge Marking *<br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">No$gba Fix</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">No$Pass Blue Screen *</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">No$Fix Save Game Code *</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Complete Pokedex w National Dex (Select)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">All Pokemon Catched</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Max BP</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Day Care Max Level 1st Pokemon</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">*</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Day Care Max Level 2nd Pokemon*</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Day Care Max Level Both*</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Day care Fee= 0 *</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Egg Quick Hatch</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Favorite song playing on the screen to discard items </span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">View Secret ID [Select+Up]</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Press Select+Up then look at your money, it'll be your sID.</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Modify ID number</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Modify Secret ID number</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Pokemon EXP</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">:x2</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">::x4</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">::x8</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">::x16</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">::x32</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">::x64</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Walk Through Walls,</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Gym Badges</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">100% Capture Rate</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Trainers Will Not Block Pokeballs </span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Message/Text  fast display </span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Disable No Exp AP Credits to 2ch</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">No Encounters, Push R for Instant Encounter</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Wild Pokemon Modifier By  Kazowar</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Wild Pokemon Modifier (alternate,Press LR)</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Move Modifier*</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Nature Modifier *<br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Immediate Turn (could be mistranlated)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Movement Codes</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"> </span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Double Speed</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"> </span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Always Run like in a Bike, Hold B to walk</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Hold B to be able to walk through tall grass</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Walk Through Walls </span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Marking Codes</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Mark Pokemon for Pokerus </span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Max HP IVs</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Max Attack IVs</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Max Defense IVs</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Max Sp. Atk IVs</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Max Sp. Def IVs</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Max Speed IVs</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">All Ribbons</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Rematch Trainers (Hold L)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">No Forced Trainer Battles (Hold L)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">View IV/EV in Status (L for EV, R for IV, Start for normal)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Access Computer Everywhere(Start)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Season Modifier</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">:Activate Code Before Save Game, Restart The Game and Season Changed</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">[SEL+Up]Spring</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">[SEL+Right]Summer</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">[SEL+Down]Autumn</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">[SEL+Left]Winter</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">In Battle Codes</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">1st Pokemon HP Never Decrease</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"> </span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"> </span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Enemy 1 has 1HP (Select)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">PP Never Decrease</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Learn Any TM</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">TM/HM Deleter During Battle</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Delete Move Slot 1(Select+UP)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Delete Move Slot 2 (Select+RIGHT)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Delete Move Slot 3 (Select+DOWN)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Delete Move Slot 4(Select+LEFT)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Bag Modifier Codes</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"> </span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Bag Modier Slot 1</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"> </span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Medicine Bag Modifier (Recovery Items)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Med Bag Slot 1</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">TM Bag Modifiers(anything about TM and HM, HMs are still regarded as key items)</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">TM Bag Slot 1</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Have all TMs and HMs v1 [SELECT]</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Have all TMs and HMs v2 [SELECT]</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">View Codes*</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Wide/ Map Like View*</span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Shiny Encounter</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">Random Encounter Fully Evolved Pokemon </span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\">*<br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"></span><br />\n<span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: small;\"><span class=\"Apple-style-span\" style=\"font-size: 12px;\"><br />\n</span></span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: 12px;\"><br />\n</span><span class=\"Apple-style-span\" style=\"color: #aca899;\"Calibri\",\"Arial\",\"Tahoma\",\"Verdana\",\"Segoe UI\",\"Geneva\",sans-serif; font-size: small;\"><span class=\"Apple-style-span\" style=\"font-size: 12px;\"><br />\n</span></span></div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-1849152443710416848",
    "slug": "2010-new-confirmed-pokemon-as-of-today-416848",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "new confirmed pokemon as of  today",
    "published": "2010-09-17T05:30:00Z",
    "updated": "2010-09-17T05:50:55.773Z",
    "year": 2010,
    "dateFormatted": "Sep 17, 2010",
    "categories": [],
    "excerpt": "try to log on to the largest Pokemon community in the world to take a sneak peak of the latest confirmed Pokemon http://www.pokecommunity.com/ * registrantion required BTW anyways just to share my thoughts about it.. som...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 122,
    "readingTime": "1 min read",
    "content": "try to log on to the largest Pokemon community in  the world to take a sneak peak  of the latest confirmed Pokemon  <br />\n<a href=\"http://www.pokecommunity.com/showthread.php?t=226293\">http://www.pokecommunity.com/</a><br />\n* registrantion required BTW<br />\n<br />\nanyways just to share my thoughts about it.. some of the new Pokemon are really bold and inventive in terms design however some (I have to say this) just pure great misses to account. in comparison to the 4rth generation, I must say that the 5th is the \"High Fashion Version\" of all Pokemon generations. I suppose the entire Pokemon franchise did such bold designs not to impress people but rather to put the commercial value of the franchise to the next Level.<br />\n<br />\nto put a note it Im really excited to play the games..."
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-9095413192041664855",
    "slug": "2010-much-information-about-generation-5-664855",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Much information about Generation 5",
    "published": "2010-06-20T20:58:00Z",
    "updated": "2012-01-31T05:36:06.382Z",
    "year": 2010,
    "dateFormatted": "Jun 21, 2010",
    "categories": [
      "Pokemon"
    ],
    "excerpt": "",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 0,
    "readingTime": "1 min read",
    "content": "<object width=\"580\" height=\"360\"><param name=\"movie\" value=\"http://www.youtube.com/v/lpK1pzNuRZQ&hl=en_US&fs=1&color1=0x2b405b&color2=0x6b8ab6&border=1\"></param><param name=\"allowFullScreen\" value=\"true\"></param><param name=\"allowscriptaccess\" value=\"always\"></param><embed src=\"http://www.youtube.com/v/lpK1pzNuRZQ&hl=en_US&fs=1&color1=0x2b405b&color2=0x6b8ab6&border=1\" type=\"application/x-shockwave-flash\" allowscriptaccess=\"always\" allowfullscreen=\"true\" width=\"580\" height=\"360\"></embed></object>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-3537559585522102651",
    "slug": "2010-it-is-an-impossible-dream-but-still-workableupdate-102651",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "It is an Impossible Dream But still workable(Updated)",
    "published": "2010-06-20T16:00:00Z",
    "updated": "2011-10-31T16:18:46.795Z",
    "year": 2010,
    "dateFormatted": "Jun 21, 2010",
    "categories": [
      "Desmume",
      "Action Replay"
    ],
    "excerpt": "Not to the knowledge of the many, for quite some time DeSmuMe (an emulator for Nintendo DS) was able to access the WFC (Wi-Fi area like wifi plaza in Pokemon Games). it was a feature that the developers were so proud abo...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 1,
    "comments": [
      {
        "author": "Anonymous",
        "published": "2011-01-28T11:52:12.786Z",
        "dateFormatted": "Jan 28, 2011",
        "text": "why not huh?im tired of playing alone on desmume"
      }
    ],
    "wordCount": 267,
    "readingTime": "2 min read",
    "content": "Not to the knowledge of the many, for quite some time DeSmuMe (an emulator for Nintendo DS) was able to access the WFC (Wi-Fi area like wifi plaza in Pokemon Games). it was a feature that the developers were so proud about of but then again the unimaginable happened.<br />\n<br />\nof course in any emulators success comes with its user, and as of this case the users of DeSmuMe got a the best judgment from Nintendo which is the permanent block on access on the main Nintendo Server by emulator users. Up to this point in time no one can have access on the area via.<br />\n<br />\nNow I just want to raise some points. number one Nintendo's main server hosts this what ever feature of the game that is for their legit subscribers and when I say legit meaning those who owns a DS and use such services from Nintendo. So let us all be logical (emulator users) it is only fair for Nintendo to such calls. I think we do not need to debate on the legality and legitimacy of emulators and ROMs about this issue. and essentially we do not need such features of the game.<br />\n<br />\nI suggest to the developers of the DeSmuMe to focus more on how wirelessly link games with another (PC to Another PC and PC within PC). you guys were successful in activating pal park and the Sinnoh underground of Pokemon platinum . so why not just focus on restoring the link capability of the game. <br />\n<br />\nand the last resort that we can do is to simply make our own WFC"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-4414798923198653514",
    "slug": "2010-emulation-news-underground-on-pokemon-platinum-acc-653514",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Emulation News : Underground on Pokemon Platinum  accessible on Desmume",
    "published": "2010-06-13T00:01:00Z",
    "updated": "2012-01-30T17:07:14.809Z",
    "year": 2010,
    "dateFormatted": "Jun 13, 2010",
    "categories": [
      "Desmume",
      "Action Replay"
    ],
    "excerpt": "Just a short entry here, if you were playing Pokemon Platinum on No$GBA 2.6a you dont have access on the Underground side quest of the game. Well I'm Happy to share this information that Desmume has the capability of acc...",
    "thumbnail": "assets/blog/faospark%20logo.png",
    "imageCount": 1,
    "commentCount": 0,
    "comments": [],
    "wordCount": 78,
    "readingTime": "1 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/faospark%20logo.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: right; float: right; margin-bottom: 1em; margin-left: 1em;\"><img border=\"0\" height=\"320\" src=\"assets/blog/faospark%20logo.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/faospark%20logo.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"232\" /></a></div>\nJust a short entry here, if you were playing Pokemon Platinum on No$GBA 2.6a you dont have access on the Underground side quest of the game. Well I'm Happy to share this information that Desmume has the capability of accessing such feature on the game. just use your explorer kit to explore the underground world of Sinnoh.<br />\n<br />\n<br />\nso to sum it up Pal Park and Underground Sinnoh are key features of game that you can access on Desmume</div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-7618461931906110472",
    "slug": "2010-new-generation-5-pokemon-revealed-110472",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "New Generation 5 Pokemon Revealed",
    "published": "2010-06-12T23:51:00Z",
    "updated": "2010-06-12T23:53:25.364Z",
    "year": 2010,
    "dateFormatted": "Jun 13, 2010",
    "categories": [],
    "excerpt": "In addition to the 3 starter Pokemon and Game Mascots, 7 new pokemon are added in the roster of Pokemon. plus the New region Professor revealed for full reading and other information go to this sites http://bulbanews.bul...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 39,
    "readingTime": "1 min read",
    "content": "In addition to the 3 starter Pokemon and Game Mascots, 7 new pokemon are added in the roster of Pokemon. plus the New region Professor revealed for full reading and other information  go to this sites <br />\nhttp://bulbanews.bulbagarden.net/wiki/More_Black_and_White_information_surfacing<br />\nhttp://www.serebii.net/index2.shtml<br />\nhttp://projectpokemon.org/"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-3880638180645386192",
    "slug": "2010-how-to-get-those-hidden-box-walll-papers-on-your-4-386192",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "How to Get those hidden BOX walll papers on your 4th gen of games",
    "published": "2010-06-12T17:16:00Z",
    "updated": "2011-10-31T16:18:46.801Z",
    "year": 2010,
    "dateFormatted": "Jun 13, 2010",
    "categories": [
      "Action Replay"
    ],
    "excerpt": "though I know this knowledge about the hidden BOX wall papers in Pokemon Platinum, D and P as well as HG and SS has been around for a while but I'll still Post a blog on it. there are some points why gamers tend no to op...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 259,
    "readingTime": "2 min read",
    "content": "though I know this knowledge about the hidden BOX wall papers in Pokemon Platinum, D and P as well as HG and SS has been around for a while but I'll still Post a blog on it.<br />\n<br />\nthere are some points why gamers tend no to opt to get this wall papers; <br />\npoint 1, the initial interface for Pokemon Platinum, Diamond and Pearl was so perfectly done that you wont even notice that there are hidden wall papers in the game, just to put a point on it was actually the hackers that discovered the values of the wallpapers just right before the existence of the normal method of getting them<br />\n<br />\nPoint 2, the natural method of getting the wallpapers is by using or selecting the right words on certain people, and mind those are phrases that you need to talk to people.<br />\n<br />\nPoint 3, how will you know which combination of phrase to say and get those wall papers and lastly it is very time consuming just to get one <br />\n<br />\nwell anyhows  this what you need to do <br />\nStep 1 : go to this website :http://www.filb.de/games/tools/aikotoba<br />\nStep 2 : enter you official trainer ID fund in the game you are playing<br />\nStep 3 : tick the appropriate game you are playing<br />\nStep 4 : select the regional language you are using <br />\nStep 5 : click send and poof you have the right combination of phrases to say to the guy in jubilife city at the second floor of the TV station and primo on Violet city pokemon center"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-1822512504288725391",
    "slug": "2010-just-survived-a-trojan-malware-attack-and-a-discov-725391",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Just Survived a Trojan / Malware attack and a discovery on Desmume",
    "published": "2010-06-05T08:08:00Z",
    "updated": "2010-06-07T14:27:43.938Z",
    "year": 2010,
    "dateFormatted": "Jun 5, 2010",
    "categories": [],
    "excerpt": "Upon my quest to study more on HTML and Java script, i accidentally Opened an .exe file that was suspicious enough to begin with, well anyways, it made my computer go onto a blue screen and poof all goes my recent files...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 247,
    "readingTime": "2 min read",
    "content": "Upon my quest to study more on HTML and Java script, i accidentally Opened an .exe file that was suspicious enough to begin with, well anyways, it made my computer go onto a blue screen and poof all goes my recent files that I was working on, good thing about it is the I double clicked the file because the malware it self at a certain string was not fully compatible with one another making it me possible to access my safe mode. a few scan with my anti-virus that I tunred off that day and a very long chkdsk function with tune-up utilities and a new user account salvage the remaining of my files and walahh I'm Online again...<br />\n<br />\nas I open my Pokemon game again via Desmume, I was shocked that It started again from scratch so I had to close it up and I double checked my system. and I Discovered something.. the path setting under configuration does not seem to update on its own so therefore this could be the answer for those whose files does not seem to load even though they are in the correct folder position<br />\n<br />\n*always double check path settings guys<br />\n<br />\nAddendum to this note<br />\nthe following day it seemed that full recovery of my computer was next to impossible, good thing about is that I was able to back up most of my files, I reformatted my computer to halt the further deterioration of my files and system."
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-5414839630467252028",
    "slug": "2010-desmume-096-setting-for-pokemon-ds-games-252028",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "DeSmuMe 0.9.6 Setting for Pokemon DS Games",
    "published": "2010-05-29T23:49:00Z",
    "updated": "2011-12-02T08:55:57.212Z",
    "year": 2010,
    "dateFormatted": "May 30, 2010",
    "categories": [
      "Desmume"
    ],
    "excerpt": "for the 0.9.7 settings click here I just want to say to everyone that you can run Pokemon Heart Gold, Soul Silver Platinum, Diamond, and Pearl at full speed So might you might to know how do you set DeSmuMe 0.9.6 to run...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 6,
    "comments": [
      {
        "author": "faospark",
        "published": "2010-08-03T13:59:59.980Z",
        "dateFormatted": "Aug 3, 2010",
        "text": "make sure to enable cheats before you enter a code. if its disabled it automatically transforms the code into disabled form and does not make ito the original one. i suggest you use the latest svn relase of desmume svn 730 i think. this version has fixed this problem already"
      },
      {
        "author": "Anonymous",
        "published": "2010-11-06T23:37:26.597Z",
        "dateFormatted": "Nov 7, 2010",
        "text": "How do you get the black particle specs to go away when you're outside?"
      },
      {
        "author": "Anonymous",
        "published": "2010-11-23T06:21:09.363Z",
        "dateFormatted": "Nov 23, 2010",
        "text": "i put in an action replay code and tried to save it,it just says \"Can't save cheats to file.\" Help?"
      },
      {
        "author": "Unknown",
        "published": "2010-07-23T04:32:47.451Z",
        "dateFormatted": "Jul 23, 2010",
        "text": "How do you get the cheats to work on desmume?  If i am not mistaken, I copy the exact code from codejunkies, paste it into the box, I click update, but my code will turn from this...\n\n[94000130 fcff0000] to this--> [4000130D CFF0000D]\n\nI cannot get the cheats to work because they change on me as soon as I click update.  What is wrong?"
      },
      {
        "author": "Anonymous",
        "published": "2011-03-17T19:23:05.220Z",
        "dateFormatted": "Mar 18, 2011",
        "text": "Same here !!"
      },
      {
        "author": "faospark",
        "published": "2010-08-03T13:59:59.980Z",
        "dateFormatted": "Aug 3, 2010",
        "text": "make sure to enable cheats before you enter a code. if its disabled it automatically transforms the code into disabled form and does not make ito the original one. i suggest you use the latest svn relase of desmume svn 730 i think. this version has fixed this problem already"
      }
    ],
    "wordCount": 329,
    "readingTime": "2 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n</link></link></link>  <br />\n<div class=\"MsoNormal\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\"><a href=\"http://faospark.blogspot.com/2011/11/how-to-speed-up-desmume-097-for-pokemon.html\" target=\"_blank\">for the 0.9.7 settings click here</a></span><br />\n<span class=\"Apple-style-span\" style=\"font-size: small;\">I just want to say to everyone that you can run Pokemon Heart Gold, Soul Silver Platinum, Diamond, and Pearl at full speed</span></div>\n<div class=\"MsoNormal\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">So might you might to know how do you set DeSmuMe 0.9.6 to run at full speed on your computer? Look at the table bellow</span></div>\n<div class=\"MsoNormal\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Run Pokemon Games on Full Speed use the following setting</span></div>\n<table border=\"1\" cellpadding=\"0\" cellspacing=\"0\" class=\"MsoTableGrid\" style=\"border-collapse: collapse; border: medium none;\"><tbody>\n<tr>   <td style=\"border: 1pt solid black; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<b><span style=\"font-size: small;\">Main Tab<o:p></o:p></span></b></div>\n</td>   <td style=\"border- black black -moz-use-text-color; border-style: solid solid solid none; border-width: 1pt 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<b><span style=\"font-size: small;\">Sub Menu<o:p></o:p></span></b></div>\n</td>   <td style=\"border- black black -moz-use-text-color; border-style: solid solid solid none; border-width: 1pt 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<b><span style=\"font-size: small;\">Setting or Box Ticked or status<o:p></o:p></span></b></div>\n</td>   <td style=\"border- black black -moz-use-text-color; border-style: solid solid solid none; border-width: 1pt 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<b><span style=\"font-size: small;\">Comments /others<o:p></o:p></span></b></div>\n</td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Emulation</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Pause</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Checked</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\"><br />\n</span></div>\n</td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Emulation</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Cheats</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Disable</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Turn on   cheats only after you have loaded your saved game</span></div>\n</td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">View</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Window   size</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Change to   which  one you are comfortable with</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\"><br />\n</span></div>\n</td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">View</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Magnification   Filter </span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Choose   whatever filter you like to enhance graphics</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Down side:   most filters are compatible to very large screens only</span></div>\n</td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">View </span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Show   Toolbar</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Checked</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Keep this   open for easy restart of emulator</span></div>\n</td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Config</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Savetype</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">AutoDetect</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\"><br />\n</span></div>\n</td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Config</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">3D setting</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Renderer:   SoftRasterizer</span><br />\n<span class=\"Apple-style-span\" style=\"font-size: small;\">SoftRasterizer Options:</span></div>\n<div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Unrealistically   high…: Ticked</span></div>\n<div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Enable   Edge Marking: Ticked</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\"><br />\n</span></div>\n</td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Config</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Control   Config</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Modify to   your needs</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Key board   configuration</span></div>\n</td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Config</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Emulation   Setting</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Under   General:</span><br />\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Enable advance..: Ticked</span></div>\n<div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">BIOS: Tick   all(optional)</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">BIOS files   fixes black screen (this one is optional)</span></div>\n</td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Config</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Frame Skip</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Automatic  and 3 ticked</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\"><br />\n</span></div>\n</td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Config </span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Language</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">English</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\"><br />\n</span></div>\n</td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 56.75pt;\" valign=\"top\" width=\"76\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Config </span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 100.9pt;\" valign=\"top\" width=\"135\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Display method</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 152.45pt;\" valign=\"top\" width=\"203\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Direct   Draw SW</span></div>\n</td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 171pt;\" valign=\"top\" width=\"228\"><div class=\"MsoNormal\" style=\"margin-bottom: 0.0001pt;\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">If you are   using windows vista: Changes your graphics from aero to Basic</span></div>\n</td>  </tr>\n</tbody></table>\n<div class=\"MsoNormal\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\"> If you don’t see a particular submenu here that is not tackled then just let it be, don’t modify those other setting</span></div>\n<div class=\"MsoNormal\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">If you are planning to switch from NO$GBA to DeSmuMe its only simple. </span><br />\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Make sure to have your battery file or Save file of NO$GBA in Raw SAV format.</span></div>\n<div class=\"MsoNormal\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\">Next make a copy of your ROM and SAV/ Battery  file to the Folder of DeSmuMe</span><br />\n<span class=\"Apple-style-span\" style=\"font-size: small;\">then Run DeSmuMe</span><br />\n<span class=\"Apple-style-span\" style=\"font-size: small;\">click file an then Open Rom, then select your rom</span><br />\n<span class=\"Apple-style-span\" style=\"font-size: small;\">once the ROM starts to run, Click file again, locate import battery file, select the Raw SAV format from the NO$GBA save file </span><br />\n<span class=\"Apple-style-span\" style=\"font-size: small;\">then after that you’ll be able to load your NO$GBA file DeSmuME</span><br />\n<span class=\"Apple-style-span\" style=\"font-size: small;\"><br />\n</span></div>\n<div class=\"MsoNormal\">\n<span class=\"Apple-style-span\" style=\"font-size: small;\"><br />\n</span></div>\n<div class=\"MsoNormal\">\n<span style=\"font-size: x-small;\"><br />\n</span></div>\n</div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-7936070925361872404",
    "slug": "2010-nogba-vs-desmume-872404",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "NO$GBA Vs DesMuMe",
    "published": "2010-05-28T23:24:00Z",
    "updated": "2011-10-31T16:17:16.883Z",
    "year": 2010,
    "dateFormatted": "May 29, 2010",
    "categories": [
      "Desmume"
    ],
    "excerpt": "Essentially DS emulation almost is as close to full completion, probably it’s only the Wi-Fi technology that is needed to wrap it up. With this feature absent there are certain things that you cannot actually do on Playi...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 1,
    "comments": [
      {
        "author": "Modderriffic",
        "published": "2011-06-25T16:49:01.406Z",
        "dateFormatted": "Jun 26, 2011",
        "text": "DesMuMe FTW!!!"
      }
    ],
    "wordCount": 893,
    "readingTime": "5 min read",
    "content": "  <br />\n<div class=\"MsoNormal\">Essentially DS emulation almost is as close to full completion, probably it’s only the Wi-Fi technology that is needed to wrap it up. With this feature absent there are certain things that you cannot actually do on Playing Pokemon trades, evolution of some Pokemon, Entering Wi-Fi Tournaments, accepting Mystery Gifts. On the contrary of it there are actually a lot of ways you can do to enhance your gaming experience and make the work like as if it is was the real deal for you. </div><div class=\"MsoNormal\"><b>Emulators<o:p></o:p></b></div><div class=\"MsoNormal\">Probably you have asked yourself what is the Best emulator for Pokemon Ds games? Well about two years ago I began playing Pokemon Ds games through an emulator using NO$GBA. That time NO cash was its peak, point one is the fact that is compatible to GBA game and two it was the fastest in terms of speed while playing the game  and three it is easy to use almost the same using VBA. </div><div class=\"MsoNormal\">NO$GBA v 2.6a<br />\nNO$GBA was able to transition smoothly from GBA support to NDS support. For the longest time I was using this emulator but the down side of it  is since January 2008 it was never updated. A few months later I discovered an add-on that enabled me to use the emulator like VBA, NO$zoomer enables you to play a game at a much larger screen and lets you use graphic filters to further enhance game graphics. It was almost a perfect emulator  and actually a force to reckon with in the programming industry. </div><div class=\"MsoNormal\">For a time it (No$GBA) was at the same status of visual boy advance. But after the release of No$GBA 2.6a it remained stagnant to this very day. A good thing to note on this emulator is you can actually run Pokemon Diamond, Pearl and Platinum at full speed with very little graphical distortion. With it many players were able to finish Pokemon DS games using No$. Aside from the Wi-Fi issue , emulation on No$ also was not able to support a key a feature in the game which is the Pal Park, a place in the game that lets you migrate Pokemon form games of the third Generation to Diamond, Pearl and Platinum. However Ideas (another emulator) was able to activate this feature using a special method. I don’t have much info about it for the moment but it was only compatible to Pearl and Diamon only and not to platinum.</div><div class=\"MsoNormal\">Upon the release of Pokemon Heart Gold and Soul Silver, a new issue came up playing both games in No$. Essentially the programming of Heart Gold and Soul Silver is the same with the three previous games but with a minor fix and some enhancements. Both games while being played on No$ experiences a minor black screen glitch where in the scripting of ROM can’t be read by the emulator so of course the hackers of the world made a great solution in tweaking the RAM of the game and hence the birth of the Black Screen fix code. This code provided a temporal solution to the problem but come to think of it the realization of things is: this is as far as No$ supporters can go.</div><div class=\"MsoNormal\">On the programming side of things No$GBA 2.6a still supported a generic Battery save file type which is essential for hacking the game and at the same time provided a port / import of battery file for other emulators to use and special programs like PokeSav thus hence came up the rise of No$GBA’s contemporaries ie: IdeaS and DeSmuMe.</div><div class=\"MsoNormal\">DeSmuMe 0.9.6 </div><div class=\"MsoNormal\">Upon my quest for better gaming experience, I stumbled upon a video on YouTube that actually caught my eye and surprised me. It was a video about Pal Park access using an emulator and blew my mind away for a moment. </div><div class=\"MsoNormal\">So let us break it down. DeSmuMe is an emulator that is used to be owned by a programmer then at certain point he made it open source so that other programmers can enhance it. So you might be wondering what is the advantage of using of DeSmuMe against NO$?  we’ll try consider update status in terms of the software;  No$GBA never had an update since 2008, while DeSmuMe has an update and different types of release almost every day. The site dictates what will be the stable release in terms of DeSmuMe. Next Point, in the latest release of DeSmuMe, the black screen issue is almost resolved. And another good thing about DeSmuMe is that you can access Pal Park with it.</div><div class=\"MsoNormal\">So just to give you an idea of the picture look at this table </div><div class=\"MsoCaption\" style=\"page-break-after: avoid;\">Table Comparision 1: while Playing Heart Gold and Soul Silver</div><table border=\"1\" cellpadding=\"0\" cellspacing=\"0\" class=\"MsoTableGrid\" style=\"border-collapse: collapse; border: medium none;\"><tbody>\n<tr>   <td style=\"border: 1pt solid black; padding: 0in 5.4pt; width: 143.4pt;\" valign=\"top\" width=\"191\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\"><br />\n</div></td>   <td style=\"border- black black -moz-use-text-color; border-style: solid solid solid none; border-width: 1pt 1pt 1pt medium; padding: 0in 5.4pt; width: 175.8pt;\" valign=\"top\" width=\"234\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">NO$GBA 2.6a</div></td>   <td style=\"border- black black -moz-use-text-color; border-style: solid solid solid none; border-width: 1pt 1pt 1pt medium; padding: 0in 5.4pt; width: 159.6pt;\" valign=\"top\" width=\"213\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">DeSmuME 0.9.6</div></td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 143.4pt;\" valign=\"top\" width=\"191\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Actual Game Speed </div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 175.8pt;\" valign=\"top\" width=\"234\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">10/10</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 159.6pt;\" valign=\"top\" width=\"213\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">9/10</div></td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 143.4pt;\" valign=\"top\" width=\"191\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Black Screen Fix</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 175.8pt;\" valign=\"top\" width=\"234\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Usage of Code or Bios File</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 159.6pt;\" valign=\"top\" width=\"213\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Use of code only on occasions sometime game restart will do</div></td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 143.4pt;\" valign=\"top\" width=\"191\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Pal Park Access</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 175.8pt;\" valign=\"top\" width=\"234\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">NO</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 159.6pt;\" valign=\"top\" width=\"213\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">YES</div></td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 143.4pt;\" valign=\"top\" width=\"191\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">GBA Slot Recognition</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 175.8pt;\" valign=\"top\" width=\"234\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">NO</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 159.6pt;\" valign=\"top\" width=\"213\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">YES</div></td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 143.4pt;\" valign=\"top\" width=\"191\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Pokemon Box Speed</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 175.8pt;\" valign=\"top\" width=\"234\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Every 20 to 30 secs will go Uberly slow</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 159.6pt;\" valign=\"top\" width=\"213\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Fast</div></td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 143.4pt;\" valign=\"top\" width=\"191\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Pokethlon Access and Speed</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 175.8pt;\" valign=\"top\" width=\"234\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Access Yes: Speed UBER SLOW</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 159.6pt;\" valign=\"top\" width=\"213\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Access Yes: Speed Very Fast</div></td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 143.4pt;\" valign=\"top\" width=\"191\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Software Update</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 175.8pt;\" valign=\"top\" width=\"234\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Never</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 159.6pt;\" valign=\"top\" width=\"213\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Regular</div></td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 143.4pt;\" valign=\"top\" width=\"191\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Action Replay Support </div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 175.8pt;\" valign=\"top\" width=\"234\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">YES</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 159.6pt;\" valign=\"top\" width=\"213\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">YES</div></td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 143.4pt;\" valign=\"top\" width=\"191\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Battery File Import option</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 175.8pt;\" valign=\"top\" width=\"234\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">NO</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 159.6pt;\" valign=\"top\" width=\"213\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">YES</div></td>  </tr>\n<tr>   <td style=\"border-color: -moz-use-text-color black black; border-style: none solid solid; border-width: medium 1pt 1pt; padding: 0in 5.4pt; width: 143.4pt;\" valign=\"top\" width=\"191\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">Save state Option</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 175.8pt;\" valign=\"top\" width=\"234\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">NO</div></td>   <td style=\"border-color: -moz-use-text-color black black -moz-use-text-color; border-style: none solid solid none; border-width: medium 1pt 1pt medium; padding: 0in 5.4pt; width: 159.6pt;\" valign=\"top\" width=\"213\"><div class=\"MsoNormal\" style=\"line-height: normal; margin-bottom: 0.0001pt;\">YES</div></td>  </tr>\n</tbody></table><div class=\"MsoNormal\"><br />\n</div><div class=\"MsoNormal\">So in short what am I saying is simply is as much as I love NO$GBA, I’m now moving forward with DeSmuMe.  </div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-40069300765849705",
    "slug": "2010-emulation-on-my-perspective-849705",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Emulation On my Perspective",
    "published": "2010-05-28T23:22:00Z",
    "updated": "2011-10-31T16:17:16.818Z",
    "year": 2010,
    "dateFormatted": "May 29, 2010",
    "categories": [
      "Desmume"
    ],
    "excerpt": "Emulation of Pokemon games have been around for some time now. In the past, game emulation is always criticized for certain things like copy right infringement, promotion of piracy, stealing of intellectual property and...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 421,
    "readingTime": "3 min read",
    "content": "</meta></meta></meta></meta></link></link></link>  <br />\n<div class=\"MsoNormal\">Emulation of Pokemon games have been around for some time now.  In the past, game emulation is always criticized for certain things like copy right infringement, promotion of piracy, stealing of intellectual property and many more.  But throughout the years game emulation has proved to be a type of technology of its own, it went from an ugly disposition into a status symbol for emulator developers to reverse engineer a game and make it compatible to other games itself.  </div><div class=\"MsoNormal\">Emulation plays a vital role for games to be successful, some may argue on this, but the good thing about emulators is that it directly/indirectly promotes games and elevates the game’s popularity to a level that it is inarguably a real “Must Have”.  Think of this way, it was through young that adults in the 90’s were able to recognize and merit the idea of games and translate them into your Personal computers and vice versa in terms of the advancement of the emulators.</div><div class=\"MsoNormal\"> As for the here and now kids who use to own Nintendo Gameboy plus GB Pocket as well as GB color and GBA, play those games from way back when through emulators. Emulator’s is actually an avenue for gamers to play classic game like Super Mario Bro’s Pacman, Bee wWings, Space Invaders, Galaga and many more</div><div class=\"MsoNormal\">As an additional, emulation has very little effects on the market of Nintendo in terms of their income, Why? Well certainly one thing: kids will always be kids even when they are adults they will keep seeking things from their childhood and therefore whatever the advancement of the console they will follow or to the very least influence their own kids to play.  As time goes by… every kids from every generation will always would want to have a handheld device, and to top it off the main market of Nintendo Handheld games are kids who have parents who can afford and of course those adults that will always have a piece of youth on their hearts. So therefore Nintendo’s market is as solid as a Diamond. </div><div class=\"MsoNormal\">Needless to say there is a symbiotic relationship between Nintendo Technology and Emulation Technology. Often times most of game reviewers and guide makers use emulation as a substitute for console and handheld gaming. This is due to the fact that you cannot actually own all consoles at the same time.</div><div class=\"MsoNormal\">As a final note, emulation is here to stay forever and I respect this enthusiast to further on and progress this technology. Thank you guys </div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-2120390041755814290",
    "slug": "2010-pal-park-on-your-emulator-desmume-814290",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Pal Park on Your Emulator (DeSmuMe)",
    "published": "2010-05-24T19:58:00Z",
    "updated": "2011-11-21T19:19:27.778Z",
    "year": 2010,
    "dateFormatted": "May 25, 2010",
    "categories": [
      "Desmume"
    ],
    "excerpt": "for the updated version of this guide kindly click http://pkmcodedepo.iblogger.org/main/articles/palpark-on-desmume.htm Migrating Pokemon on Pal Park Via Emulator For the Past two years the emulation for DS has been slow...",
    "thumbnail": "assets/blog/step7.png",
    "imageCount": 2,
    "commentCount": 79,
    "comments": [
      {
        "author": "Anonymous",
        "published": "2010-10-17T11:49:44.601Z",
        "dateFormatted": "Oct 17, 2010",
        "text": "does this work on 0.9.5?"
      },
      {
        "author": "Talha05",
        "published": "2010-07-27T10:14:24.725Z",
        "dateFormatted": "Jul 27, 2010",
        "text": "I have the same problem.\nPlease help soon.\nThank you"
      },
      {
        "author": "problematicfellow",
        "published": "2010-08-20T11:45:17.722Z",
        "dateFormatted": "Aug 20, 2010",
        "text": "actually, im using the link one...why? does it affect the process also?"
      },
      {
        "author": "problematicfellow",
        "published": "2010-08-19T15:52:25.620Z",
        "dateFormatted": "Aug 19, 2010",
        "text": "hey, i tried everything you instructed us to do but i cannot see the migrate button on the screen...by the way, i used ar codes before but i deleted them already...does this affect the migration?"
      },
      {
        "author": "Anonymous",
        "published": "2012-07-26T06:19:59.233Z",
        "dateFormatted": "Jul 26, 2012",
        "text": "Is there a way to fix the glitch that makes Desmume not delete the migrated Pokemon from the GBA game?"
      },
      {
        "author": "problematicfellow",
        "published": "2010-08-20T04:03:40.900Z",
        "dateFormatted": "Aug 20, 2010",
        "text": "yes, i watched it..i have all the gba pokemon games and i all saved as 128kb but all i see in are the continue, new game, mystery gift, nintendo wfc settings and the wii message settings buttons...i did not see the migrate from emerald/firered button and i really don't know i missed.."
      },
      {
        "author": "faospark",
        "published": "2010-08-23T14:41:32.936Z",
        "dateFormatted": "Aug 23, 2010",
        "text": "nope you dont have to start all over again, you just need to import the battery file, before you start a new game, change first the file name of your battery file into something else then. if may, I suggest you try to read notes on the capability of your emulator. Im wrote this guide in the premise that you know how to trouble shoot things as basic as this"
      },
      {
        "author": "faospark",
        "published": "2010-08-18T16:06:30.596Z",
        "dateFormatted": "Aug 19, 2010",
        "text": "its actually a glitch that is turned to a feature hahaha... anyways if you are playing heart gold and soul silver... try importing the save or battery files in both versions, for example you are playing heart gold and your almost done with your pokedex except from those version exclusive of soul silver, sav your game in HG and then open SS, next import the save file in heart gold and reset again. on the main title you'll se that the save you have in heartgold will be there. load it up and have a catching spree of soul silver pokemon."
      },
      {
        "author": "Unknown",
        "published": "2011-03-31T01:28:24.649Z",
        "dateFormatted": "Mar 31, 2011",
        "text": "i migrated twice already.. im using pokemon diamond and emerald....but when i tried to migrate pokemon from emerald. ( third time) it says save failed.... help me pls T_T"
      },
      {
        "author": "faospark",
        "published": "2010-09-30T13:40:47.433Z",
        "dateFormatted": "Sep 30, 2010",
        "text": "ok let me clarify that, you cannot trade nor link on desmume,there is no emulator of DS at this point in time that can do that... probably if there something out there then I would have posted it... what can desmume do is the gba slot mode which is clearly demonstrated on the video above(please refer to video there)..."
      },
      {
        "author": "Caio",
        "published": "2011-05-15T00:01:52.160Z",
        "dateFormatted": "May 15, 2011",
        "text": "Faospark, if you have any errors in spelling, is the fault of google translatte. I am Brazilian and I do not know speak English right."
      },
      {
        "author": "faospark",
        "published": "2010-09-30T07:10:06.968Z",
        "dateFormatted": "Sep 30, 2010",
        "text": "make sure to use the right save type, next try to have atleast 2 gba games and saves, use them alternatively until it works... mind you that there is a big probability to that this will fails as the youtube says"
      },
      {
        "author": "Anonymous",
        "published": "2010-11-13T01:35:23.714Z",
        "dateFormatted": "Nov 13, 2010",
        "text": "well it works for me.. but the speed suck in desmume :o"
      },
      {
        "author": "Anonymous",
        "published": "2010-09-30T11:29:31.409Z",
        "dateFormatted": "Sep 30, 2010",
        "text": "i use 3 different copies of one game. send me a video how to do trade and link of desmume. trivedi.yash@rocketmail.com"
      },
      {
        "author": "faospark",
        "published": "2011-05-13T21:34:36.675Z",
        "dateFormatted": "May 14, 2011",
        "text": "@Caio: make sure to use an SVN of desmume"
      },
      {
        "author": "Anonymous",
        "published": "2010-10-15T12:10:34.499Z",
        "dateFormatted": "Oct 15, 2010",
        "text": "I get stuck with the internal clock error :("
      },
      {
        "author": "faospark",
        "published": "2011-05-16T08:14:11.181Z",
        "dateFormatted": "May 16, 2011",
        "text": "make sure to have multiple a gba game save. everytime you attempt to migrate pokemon switch between those gba game saves ( ruby, sapphire, emerald, leaf green, fire red )also make sure to organize your folders. the gba saves must be in the rom Folder or Battery Folder."
      },
      {
        "author": "Anonymous",
        "published": "2010-08-16T21:54:42.774Z",
        "dateFormatted": "Aug 17, 2010",
        "text": "Yea I got it to work too, and it works like a charm :).\nBut a little glitch I found, the migrated pokemon don't dissappear from fire red. I guess Desmume can't edit the .sav file? But that just makes it better :P"
      },
      {
        "author": "Anonymous",
        "published": "2010-10-25T16:23:06.665Z",
        "dateFormatted": "Oct 26, 2010",
        "text": "Hello! I am using \nDeSmuME 0.9.6\nVisualBOy 1.8\nNDS - Pokemon Siliver\nGBA - Emerald (Already change the save be 128Kb)\nAfter migrate I think it's success, however, when I go into the Pal Park. It does not allow me to go inside.....Pls Help!"
      },
      {
        "author": "Caio",
        "published": "2011-05-13T16:59:07.820Z",
        "dateFormatted": "May 14, 2011",
        "text": "I am not able to do the Pal Park and have even know why. My image. sav does not appear, and every time I try to upload my very own game by game appears to start a new one. Can anyone help me please?"
      },
      {
        "author": "problematicfellow",
        "published": "2010-08-20T09:43:52.962Z",
        "dateFormatted": "Aug 20, 2010",
        "text": "my version is desmume 0.9.6 x 86...\n\nand yeah i followed all your instruction...but nothing happened :(.. is it because of my action replay codes and pokesav codes? i really don't know what to do...:("
      },
      {
        "author": "Anonymous",
        "published": "2010-11-16T17:03:43.355Z",
        "dateFormatted": "Nov 17, 2010",
        "text": "after selecting the migration pokemon option it says migration failed if you could figer out why it comes then mail me at bonika08-2007@yahoo.com"
      },
      {
        "author": "Anonymous",
        "published": "2010-10-07T14:31:25.051Z",
        "dateFormatted": "Oct 7, 2010",
        "text": "neh... doesn't work dude..."
      },
      {
        "author": "Unknown",
        "published": "2011-03-31T01:26:24.760Z",
        "dateFormatted": "Mar 31, 2011",
        "text": "i got it to work but when i am saving.. it says save failed........."
      },
      {
        "author": "Anonymous",
        "published": "2010-09-28T09:29:45.243Z",
        "dateFormatted": "Sep 28, 2010",
        "text": "i am trying to trade between diamond and ruby. all goes fine but the save fails. please help"
      },
      {
        "author": "faospark",
        "published": "2010-08-20T10:58:15.643Z",
        "dateFormatted": "Aug 20, 2010",
        "text": "hhhm well I you try to visit this site for the latest svn release of DesMume\nhttp://www.emucr.com/\n\ndownload the latest release of desmume\nhttp://www.emucr.com/2010/08/desmume-svn-r3750.html\n\nnext I want to also ask which version of visual boy are you using? are you using the link one or the regular emulator or an SVN Release of it."
      },
      {
        "author": "Caio",
        "published": "2011-05-14T23:41:16.242Z",
        "dateFormatted": "May 15, 2011",
        "text": "How?"
      },
      {
        "author": "faospark",
        "published": "2011-05-16T08:02:15.021Z",
        "dateFormatted": "May 16, 2011",
        "text": "@Caio download the lastest svn in http://www.emucr.com/ .. and google translate is not perfect so translation to other language varies"
      },
      {
        "author": "faospark",
        "published": "2010-08-03T13:53:53.461Z",
        "dateFormatted": "Aug 3, 2010",
        "text": "sorry for the late replay... I need to know if you guys are using an SVN release of DESMUME. \nbut trouble shoot purposes tr to have atleast two generation three games with the right save type. place both of those game on the main desmume folder amd and do the gba slot guitar grip troble shoot method(use the two games alternately). if you still have an emulator of generation three game try to export a . sav file also on the desmume folder. a goo dthing to note also is that desmume must NOT be found on your program files ok"
      },
      {
        "author": "faospark",
        "published": "2010-09-29T08:02:54.445Z",
        "dateFormatted": "Sep 29, 2010",
        "text": "at first anonymous, try to use later svn of desmume"
      },
      {
        "author": "faospark",
        "published": "2010-10-18T08:50:23.181Z",
        "dateFormatted": "Oct 18, 2010",
        "text": "Im using 0.9.6... its worth a try though"
      },
      {
        "author": "faospark",
        "published": "2010-08-19T21:59:54.857Z",
        "dateFormatted": "Aug 20, 2010",
        "text": "@problematicfellow, have you watched the video?, anyways have atleast 2 3rd generation games and and their save games, try to trouble shoot using the two alternately,"
      },
      {
        "author": "dibabasu",
        "published": "2011-11-04T03:55:58.701Z",
        "dateFormatted": "Nov 4, 2011",
        "text": "hey faospark when i migrate pkmn from emerald to platinum but it says save failed. how i fix his problem?"
      },
      {
        "author": "Unknown",
        "published": "2010-07-09T22:58:51.198Z",
        "dateFormatted": "Jul 10, 2010",
        "text": "hey dude... i've been trying to transfer my pokémon... i do everything exactly as you say... but it doesn't seem to work... my games are... pokémon heartgold and pokémon leafgreen... can you help me?"
      },
      {
        "author": "Anonymous",
        "published": "2010-10-02T04:47:34.634Z",
        "dateFormatted": "Oct 2, 2010",
        "text": "how to get events on desmume"
      },
      {
        "author": "problematicfellow",
        "published": "2010-08-19T15:54:44.858Z",
        "dateFormatted": "Aug 19, 2010",
        "text": "and btw i used pokemon platinum (xenophobia)"
      },
      {
        "author": "Anonymous",
        "published": "2010-09-30T05:26:43.276Z",
        "dateFormatted": "Sep 30, 2010",
        "text": "i also tried svn 1761. it doesn't take the save game"
      },
      {
        "author": "faospark",
        "published": "2010-10-14T13:32:31.369Z",
        "dateFormatted": "Oct 14, 2010",
        "text": "well thank you for that information ... Im on vista my odds are 3/5 tries"
      },
      {
        "author": "faospark",
        "published": "2010-09-29T08:04:08.614Z",
        "dateFormatted": "Sep 29, 2010",
        "text": "at second anonymous, you can download it in torrent sites. you can even find links on youtube"
      },
      {
        "author": "faospark",
        "published": "2010-10-09T03:42:27.362Z",
        "dateFormatted": "Oct 9, 2010",
        "text": "Oh well... then its not my problem any more.. but Im Pretty much sure for my friends and for my laptop it works... those screen shots there are from my computer and that video alone says it all that it has odds higher on the non working side..."
      },
      {
        "author": "Anonymous",
        "published": "2010-09-29T05:03:35.263Z",
        "dateFormatted": "Sep 29, 2010",
        "text": "where can i get english version of pokemon platinum"
      },
      {
        "author": "dr.maniac",
        "published": "2010-10-13T06:49:12.810Z",
        "dateFormatted": "Oct 13, 2010",
        "text": "ok so i tried it and it didnt work i kept tryin for two hours on windows xp and didnt work but then i started windows 7 and it worked on the first try.so my opinion is if u hav windows xp u will hav 1/5 chance of it workin"
      },
      {
        "author": "Anonymous",
        "published": "2010-10-01T03:46:38.910Z",
        "dateFormatted": "Oct 1, 2010",
        "text": "i am telling that send me a link of desmume svn you are talking about."
      },
      {
        "author": "faospark",
        "published": "2010-08-03T13:54:37.378Z",
        "dateFormatted": "Aug 3, 2010",
        "text": "btw you are invited to sign up and become members of my site http://faospark.webs.com"
      },
      {
        "author": "Anonymous",
        "published": "2010-09-30T05:04:01.758Z",
        "dateFormatted": "Sep 30, 2010",
        "text": "i downloaded svn 3130 but still the save fails"
      },
      {
        "author": "Anonymous",
        "published": "2010-11-07T17:02:38.019Z",
        "dateFormatted": "Nov 8, 2010",
        "text": "error reading the game boy advance game pak's save file\nit's either corrupted or no savefile at all. how do i fix this? :("
      },
      {
        "author": "faospark",
        "published": "2010-08-20T09:13:02.154Z",
        "dateFormatted": "Aug 20, 2010",
        "text": "if I may ask what version of desmume are you using? and lastly did you this portion of the guide\n\"# On the Emulation Tab click GBA slot, then select Guitar Grip, thick click yes when ask to reset rom\n# After the reset, on the Emulation Tab again click GBA Slot, then select GBA game then locate Pokemon Fire Red, click yes when asked to reset the game\n# Lastly let game boot on the title screen on the load section, there should be a menu that will appear Migrate Pokemon Fire Red or something that. And whoolah you can now migrate Pokemon from this game\""
      },
      {
        "author": "Anonymous",
        "published": "2010-08-12T14:05:30.876Z",
        "dateFormatted": "Aug 12, 2010",
        "text": "This is awesome!\nexactly what i was looking for.\nthank you"
      },
      {
        "author": "faospark",
        "published": "2010-09-29T13:25:52.477Z",
        "dateFormatted": "Sep 29, 2010",
        "text": "its  sub revision release of desmume. you can download them on emucr.com"
      },
      {
        "author": "Anonymous",
        "published": "2011-02-02T06:24:03.290Z",
        "dateFormatted": "Feb 2, 2011",
        "text": "I can get Pokemon Firered to work but none of the other 3rd gens, they had all the good pokemon too!"
      },
      {
        "author": "Anonymous",
        "published": "2011-07-27T23:19:04.833Z",
        "dateFormatted": "Jul 28, 2011",
        "text": "Hey, Faospark-please click on my ads please!"
      },
      {
        "author": "problematicfellow",
        "published": "2010-08-21T06:25:32.681Z",
        "dateFormatted": "Aug 21, 2010",
        "text": "oh, but the problem is how to transfer my data from the vba link to the regular one? does it mean i have to start all over again in my gba? :("
      },
      {
        "author": "Caio",
        "published": "2011-05-21T15:47:23.864Z",
        "dateFormatted": "May 21, 2011",
        "text": "Hello. I'm again. I desist to Pal Park. I not get this. The language not only is a problem. I'm realy know make this. But, my brother Asked if he is to trade some pokemons with me.Before I forget. Thanks for your help."
      },
      {
        "author": "faospark",
        "published": "2010-08-20T14:24:01.115Z",
        "dateFormatted": "Aug 20, 2010",
        "text": "yup it does, from what Ive Experienced it has 4/10 chances"
      },
      {
        "author": "Anonymous",
        "published": "2010-09-29T09:55:31.943Z",
        "dateFormatted": "Sep 29, 2010",
        "text": "hi i am both the anonymous. mail on yahoo was also done by me. what do you mean by later svn of desmume"
      },
      {
        "author": "faospark",
        "published": "2011-11-04T14:29:28.718Z",
        "dateFormatted": "Nov 4, 2011",
        "text": "do multiple copies of the emerald save file, preferable place those files where your platinum save file is located, then every time it fails try to switch between the copies of the emerald sav file, that how i trouble shoot it"
      },
      {
        "author": "faospark",
        "published": "2010-10-01T08:36:11.853Z",
        "dateFormatted": "Oct 1, 2010",
        "text": "ok then go to http://www.emucr.com then locate a DESMUME SVN there..."
      },
      {
        "author": "Anonymous",
        "published": "2010-11-13T01:37:37.556Z",
        "dateFormatted": "Nov 13, 2010",
        "text": "oh yeah one more thing if you play with VBAlink, you should rename the savefile example: firered.sa1\nto\nfirered.sav\n\ncoz in vbalink it's saved as .sa1 not .sav"
      },
      {
        "author": "faospark",
        "published": "2010-08-23T14:41:32.936Z",
        "dateFormatted": "Aug 23, 2010",
        "text": "nope you dont have to start all over again, you just need to import the battery file, before you start a new game, change first the file name of your battery file into something else then. if may, I suggest you try to read notes on the capability of your emulator. Im wrote this guide in the premise that you know how to trouble shoot things as basic as this"
      },
      {
        "author": "faospark",
        "published": "2010-08-18T16:06:30.596Z",
        "dateFormatted": "Aug 19, 2010",
        "text": "its actually a glitch that is turned to a feature hahaha... anyways if you are playing heart gold and soul silver... try importing the save or battery files in both versions, for example you are playing heart gold and your almost done with your pokedex except from those version exclusive of soul silver, sav your game in HG and then open SS, next import the save file in heart gold and reset again. on the main title you'll se that the save you have in heartgold will be there. load it up and have a catching spree of soul silver pokemon."
      },
      {
        "author": "faospark",
        "published": "2010-09-30T13:40:47.433Z",
        "dateFormatted": "Sep 30, 2010",
        "text": "ok let me clarify that, you cannot trade nor link on desmume,there is no emulator of DS at this point in time that can do that... probably if there something out there then I would have posted it... what can desmume do is the gba slot mode which is clearly demonstrated on the video above(please refer to video there)..."
      },
      {
        "author": "faospark",
        "published": "2010-09-30T07:10:06.968Z",
        "dateFormatted": "Sep 30, 2010",
        "text": "make sure to use the right save type, next try to have atleast 2 gba games and saves, use them alternatively until it works... mind you that there is a big probability to that this will fails as the youtube says"
      },
      {
        "author": "faospark",
        "published": "2011-05-13T21:34:36.675Z",
        "dateFormatted": "May 14, 2011",
        "text": "@Caio: make sure to use an SVN of desmume"
      },
      {
        "author": "faospark",
        "published": "2011-05-16T08:14:11.181Z",
        "dateFormatted": "May 16, 2011",
        "text": "make sure to have multiple a gba game save. everytime you attempt to migrate pokemon switch between those gba game saves ( ruby, sapphire, emerald, leaf green, fire red )also make sure to organize your folders. the gba saves must be in the rom Folder or Battery Folder."
      },
      {
        "author": "faospark",
        "published": "2010-08-20T10:58:15.643Z",
        "dateFormatted": "Aug 20, 2010",
        "text": "hhhm well I you try to visit this site for the latest svn release of DesMume\nhttp://www.emucr.com/\n\ndownload the latest release of desmume\nhttp://www.emucr.com/2010/08/desmume-svn-r3750.html\n\nnext I want to also ask which version of visual boy are you using? are you using the link one or the regular emulator or an SVN Release of it."
      },
      {
        "author": "faospark",
        "published": "2011-05-16T08:02:15.021Z",
        "dateFormatted": "May 16, 2011",
        "text": "@Caio download the lastest svn in http://www.emucr.com/ .. and google translate is not perfect so translation to other language varies"
      },
      {
        "author": "faospark",
        "published": "2010-08-03T13:53:53.461Z",
        "dateFormatted": "Aug 3, 2010",
        "text": "sorry for the late replay... I need to know if you guys are using an SVN release of DESMUME. \nbut trouble shoot purposes tr to have atleast two generation three games with the right save type. place both of those game on the main desmume folder amd and do the gba slot guitar grip troble shoot method(use the two games alternately). if you still have an emulator of generation three game try to export a . sav file also on the desmume folder. a goo dthing to note also is that desmume must NOT be found on your program files ok"
      },
      {
        "author": "faospark",
        "published": "2010-09-29T08:02:54.445Z",
        "dateFormatted": "Sep 29, 2010",
        "text": "at first anonymous, try to use later svn of desmume"
      },
      {
        "author": "faospark",
        "published": "2010-10-18T08:50:23.181Z",
        "dateFormatted": "Oct 18, 2010",
        "text": "Im using 0.9.6... its worth a try though"
      },
      {
        "author": "faospark",
        "published": "2010-08-19T21:59:54.857Z",
        "dateFormatted": "Aug 20, 2010",
        "text": "@problematicfellow, have you watched the video?, anyways have atleast 2 3rd generation games and and their save games, try to trouble shoot using the two alternately,"
      },
      {
        "author": "faospark",
        "published": "2010-10-14T13:32:31.369Z",
        "dateFormatted": "Oct 14, 2010",
        "text": "well thank you for that information ... Im on vista my odds are 3/5 tries"
      },
      {
        "author": "faospark",
        "published": "2010-09-29T08:04:08.614Z",
        "dateFormatted": "Sep 29, 2010",
        "text": "at second anonymous, you can download it in torrent sites. you can even find links on youtube"
      },
      {
        "author": "faospark",
        "published": "2010-10-09T03:42:27.362Z",
        "dateFormatted": "Oct 9, 2010",
        "text": "Oh well... then its not my problem any more.. but Im Pretty much sure for my friends and for my laptop it works... those screen shots there are from my computer and that video alone says it all that it has odds higher on the non working side..."
      },
      {
        "author": "faospark",
        "published": "2010-08-03T13:54:37.378Z",
        "dateFormatted": "Aug 3, 2010",
        "text": "btw you are invited to sign up and become members of my site http://faospark.webs.com"
      },
      {
        "author": "faospark",
        "published": "2010-08-20T09:13:02.154Z",
        "dateFormatted": "Aug 20, 2010",
        "text": "if I may ask what version of desmume are you using? and lastly did you this portion of the guide\n\"# On the Emulation Tab click GBA slot, then select Guitar Grip, thick click yes when ask to reset rom\n# After the reset, on the Emulation Tab again click GBA Slot, then select GBA game then locate Pokemon Fire Red, click yes when asked to reset the game\n# Lastly let game boot on the title screen on the load section, there should be a menu that will appear Migrate Pokemon Fire Red or something that. And whoolah you can now migrate Pokemon from this game\""
      },
      {
        "author": "faospark",
        "published": "2010-09-29T13:25:52.477Z",
        "dateFormatted": "Sep 29, 2010",
        "text": "its  sub revision release of desmume. you can download them on emucr.com"
      },
      {
        "author": "faospark",
        "published": "2010-08-20T14:24:01.115Z",
        "dateFormatted": "Aug 20, 2010",
        "text": "yup it does, from what Ive Experienced it has 4/10 chances"
      },
      {
        "author": "faospark",
        "published": "2011-11-04T14:29:28.718Z",
        "dateFormatted": "Nov 4, 2011",
        "text": "do multiple copies of the emerald save file, preferable place those files where your platinum save file is located, then every time it fails try to switch between the copies of the emerald sav file, that how i trouble shoot it"
      },
      {
        "author": "faospark",
        "published": "2010-10-01T08:36:11.853Z",
        "dateFormatted": "Oct 1, 2010",
        "text": "ok then go to http://www.emucr.com then locate a DESMUME SVN there..."
      }
    ],
    "wordCount": 1126,
    "readingTime": "6 min read",
    "content": "<div dir=\"ltr\" style=\"text-align: left;\" trbidi=\"on\">\n<b> for the updated version of this guide kindly click <a href=\"http://pkmcodedepo.iblogger.org/main/articles/palpark-on-desmume.htm\" target=\"_blank\">http://pkmcodedepo.iblogger.org/main/articles/palpark-on-desmume.htm</a> </b><br />\n<b>Migrating Pokemon on Pal Park Via Emulator  </b><br />\nFor the Past two years the emulation for DS has been slow and yet has a steady progression. There are actually two particular emulators that has moved and re-defined the emulation of DS games that is IdeaS and DeSmuMe. On a perspective Pokemon games almost became the gold standard of measurement of capability of emulators through out the years.<br />\n<br />\nSince the DS emulation technology came out, there are two main key issues that went with it; Wi-Fi access and GBA slot capability. Wi-Fi access gives the capability for a regular hand held game user to access Global trade station enabling users to trade with other gamers all over the world and enable to make some Pokemon evolve into its advance forms, GBA slot on the other hand enable some Pokemon appear in the wild depending to which Pokemon Cartridge is on the GBA slot of DS and of course Pal Park which gives you capability to migrate Pokemon from 3rd Generation of games. <br />\n<br />\nSince emulation is essentially grounded on script language, translating wireless fidelity technology has been difficult, the later, GBA slot capability has a stronger shot in terms in putting into emulation<br />\n<br />\n<b>Pal Park on Emulator</b><br />\nA few months ago I stumble in one of those forums that the emulator IdeaS(or some other emulator) has attained the capability of accessing Pal Park by tweaking certain settings of the emulation and usage of a hex code. The Idea did not stop when I saw a video a few days ago that DeSmuMe has the same feature. So I tried it myself and after a few mishaps it was a success with a 3/6 tries. And as a foot note of it, DeSmuMe released its new version just recently; So I Suggest for people who use emulators to try this one but I must warn you It may or may not work for you:<br />\n<br />\n<b>Requirements:</b><br />\n- Your Computer (Duh!!!), PS I don’t know if this will Work on MAC<br />\n-DeSmuMe 0.9.6 x86 <br />\n- non Patched ROM of 4th generation Game of Pokemon (Diamond, Pearl, Platinum, Heart Gold, Soul Silver)<br />\n- a save file of that game preferably the game is on a stage where you have access on Pal Park<br />\n-  Visual Boy Advance <br />\n- non Patched Rom of 3rd generation of games  for  Sapphire, Ruby, Emerald, Fire Red and Leaf Green<br />\n- a save file of that game that is in 128kb format<br />\n<br />\n<b>Settings of the emulators</b><br />\nDeSmuMe 0.9.6 x86<br />\n- on the Config Tab you have to adjust certain things to adjust :<br />\n- Config>3d setting: Renderer change it to SoftRasterizer, and tick the enable edge marking and last everything else is unticked<br />\n- Config>Emulation Setting: just tick enable bus level timing everything else is unticked<br />\n- Config> Frame Skip= 3<br />\n-Config> DirectDraw SW <br />\n-Config> Hot Key Config: change it to your needs<br />\n<br />\nVisual Boy Advance (preferably the non link one)<br />\n- Options> make sure to tick auto apply IPS/UPS…<br />\n- Options> Emulator>save type auto 128kb<br />\n<br />\n<b>Activating Pal Park and Migrating Pokemon on Diamond, Platinum, Heart Gold and Soul Silver</b><br />\n*I’ll be using Fire Red and Platinum as an example for Migrating Pokemon*<br />\n<ol>\n<li>Place the ROM and save files of the games on the folder/ Location of DeSmuMe</li>\n<li>Open the ROM of Fire Red using VBA (make sure to have 6 active Pokemon on PC Box) then save preferably inside a Pokemon Center</li>\n<li>Open the ROM of Platinum, make sure to disable cheats while booting the game, then save inside the Pal Park entrance</li>\n<li>Now this is the actual attempt, Open your DeSmuMe, Open Pokemon Platinum</li>\n<li>On the Emulation Tab click GBA slot, then select Guitar Grip, thick click yes when ask to reset rom</li>\n<li>After the reset, on the Emulation Tab again click GBA Slot, then select GBA game then locate Pokemon Fire Red, click yes when asked to reset the game </li>\n<li>Lastly let game boot on the title screen on the load section, there should be a menu that will appear Migrate Pokemon Fire Red or something that. And whoolah you can now migrate Pokemon from this game</li>\n</ol>\n*With this feature of DeSmuMe it also follows the GBA Slot Pokemon on Pokemon Platinum can be activated (you know those Pokemon that will only appear if a certain cartridge is inserted on DS)<br />\n<b>Some notes to follow on Pal Park</b><br />\n<ul>\n<li>“- The Pokemon cannot know a HM move. If it does, you will need to delete the  move via a Move Deleter in the GBA game.</li>\n<li>- HG/SS has eliminated the 1 transfer a day rule, meaning you can now  transfer your Pokemon over multiple times, but you must go in a catching  game and get them before you transfer more.</li>\n<li>- Although 100% not confirmed, you cannot transfer irregular Pokemon (Such  as Glitch Pokemon such as Bag EGG), and you cannot transfer unhatched Egg Pokemon.”(Howell 2010)</li>\n<li>- Although this should be pretty obvious, you can only transfer Pokemon from  the 3rd generation games (Ruby, Sapphire, FireRed, LeafGreen, and Emerald).  R/B/Y/G/S/C transfer are NOT compatible</li>\n</ul>\n<div class=\"separator\" style=\"clear: both; text-align: center;\">\n<a href=\"assets/blog/step7.png\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"margin-left: 1em; margin-right: 1em;\"><img border=\"0\" height=\"320\" src=\"assets/blog/step7.png\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/step7.png', 'Blog Image'); return false;\" alt=\"Blog Image\" width=\"197\" /></a></div>\n<br />\n<b>FAQs.</b><br />\n“I’m using a different type of emulator can I use this feature?”<br />\n    -Technically speaking yes by porting the battery file or converting the battery file in a DeSmuMe format<br />\n<br />\n“What is a Battery file?”<br />\n     -It’s the actual save file that is generated by your Emulator ex:” Filename.SAV”<br />\n \"<br />\nHow can I port my save/Battery File to DeSmuMe <br />\n    - if you are using NO$GBA as emulator, the Battery file can be imported fast by clicking on the file tab and then import back memory then click yes, if you are using a different emulator you can use a save type converter that you can actually download at GBAtemp<br />\n<br />\n<a href=\"assets/blog/Untitled.jpg\" target=\"_blank\" rel=\"noopener noreferrer\" imageanchor=\"1\" style=\"clear: left; float: left; margin-bottom: 1em; margin-right: 1em;\"><img border=\"0\" src=\"assets/blog/Untitled.jpg\" class=\"blog-embedded-img\" loading=\"lazy\" onclick=\"openLightbox('assets/blog/Untitled.jpg', 'Blog Image'); return false;\" alt=\"Blog Image\" /></a>“I no longer have a save file of generation three game where can I Download them?”<br />\n    - At gamefaqs.com, they still have those original files back in the day<br />\n<br />\n“How do Port my Gameshark or Action Replay Save file or .sav battery file of my Gen 3 games in VBA?”<br />\n    - click File>Import> Gameshark snapshot file<br />\n    -for .Sav file click File>Import>Battery File <br />\n<br />\n“ Im Using a patched version of the games how can I Use this Feature”<br />\n    -Then go t this page http://gbatemp.net/t193929-hack-the-pal-park-region-lock-in-pokemon-hg-ss?&amp;st=30 for more informtation on how to activate this feature<br />\n<br />\n\"are there any other Info about this feature of DeSmuMe\"<br />\nwell there is a thread post that has actually usable info about it<br />\nfollow this link http://forums.desmume.org/viewtopic.php?pid=8758<br />\n<br />\n<b>Actual Video that I found on Youtube</b><br />\n<object height=\"344\" width=\"425\"><param name=\"movie\" value=\"http://www.youtube.com/v/rR3lFNPQnvg&hl=en_US&fs=1&color1=0x2b405b&color2=0x6b8ab6\">\n\n</param>\n<param name=\"allowFullScreen\" value=\"true\">\n\n</param>\n<param name=\"allowscriptaccess\" value=\"always\">\n\n</param>\n<embed src=\"http://www.youtube.com/v/rR3lFNPQnvg&hl=en_US&fs=1&color1=0x2b405b&color2=0x6b8ab6\" type=\"application/x-shockwave-flash\" allowscriptaccess=\"always\" allowfullscreen=\"true\" width=\"425\" height=\"344\"></embed></object><br />\n<b><br />\n</b><br />\nCredits to the following:<br />\ndoubleedgedw0mbat- youtube video “http://www.youtube.com/watch?v=rR3lFNPQnvg”<br />\nCA Howell – the best Pokemon Guide found in Gamefaqs.com<br />\nKazoWar, PoryHack and the other guys on GBA temp.net for the information on Pal Park activation on DeSmuMe<br />\nand DeSmuMe.org</div>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-8193479604577603841",
    "slug": "2010-5th-generation-of-pokemon-starters-region-name-cha-603841",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "5th Generation of Pokemon; Starters, Region Name; Characters",
    "published": "2010-05-18T15:03:00Z",
    "updated": "2010-05-18T15:03:11.504Z",
    "year": 2010,
    "dateFormatted": "May 18, 2010",
    "categories": [],
    "excerpt": "Upon the closure of generation IV of Pokemon with Heart Gold and Soul Silver it is at a high time that the 5th generation of Pokemon makes it first steps of being Identified here are some of the few details of what is in...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 379,
    "readingTime": "2 min read",
    "content": "Upon the closure of generation IV of Pokemon with Heart Gold and Soul Silver it is at a high time that the 5th generation of Pokemon makes it first steps of being Identified here are some of the few details of what is in store for the next Generation of Pokemon <br />\n<br />\nLets start with the 1st set of Pokemon revealed, a few months ago it was revealed on Pokemon Sunday the Pokemon who will be one of the stars of the 13th movie of the franchise that will be part of Generation V, Zorua and its evolved form Zoroark<br />\n<br />\nNext, the Title of the new set of games; Pokemon Black and Pokemon White<br />\nNo explanation needed for the titles just look onto the logos and probably you'll understand what I mean<br />\n<br />\nrecently leaked scans of the starter pokemon has been revealed and at the same time the name of the new region; Isshu(the only known region in the game that has no letter O) well any ways along with the leaked scan come the look of the 2 new set of playable characters(based from their looks it seems that they are a little bit older than the usual playable character ie, Red,Ethan,Brendan,and Lucas)<br />\nin addition, it seems that there will new MOves in the game and the actual game graphics seem to be a little bit edged out ahead compared to generation 4 of games, <br />\nand lastly the starter Pokemon's look has been revealed<br />\n<br />\nthe Fire starter Pokemon seem to look like a fire Pig<br />\n(Notes) this is actually the first time that the fire starter pokemon is a clear cut non bi-pedal cyndaquil is actually an exemption because it can actually stand on both of its hind legs<br />\n <br />\nthe Grass starter Pokemon seem to look like a grass snake <br />\n(Notes) well this actually continuous the tradition of the starter grass to be significantly cute to a edgy odd Pokemon and for some weird reason this Pokemon reminds of treecko<br />\n<br />\nthe Water starter Pokemon seem to look like a sea otter<br />\n(Notes) Looks moree like a Panda to me<br />\n<br />\nwell anyways what ever happens to generation 5, I hope t can surpass generation IV...<br />\nfor mor readings on the following check the ff links <br />\n<a href=\"http://bulbapedia.bulbagarden.net/wiki/Generation_V\">bulbapedia generation V</a>, <a href=\"http://www.serebii.net/index2.shtml\">Serbii.net</a>"
  },
  {
    "id": "tag:blogger.com,1999:blog-7561036875557887785.post-2151035755625729749",
    "slug": "2010-release-notes-may-2010-729749",
    "blogName": "Faospark Blog",
    "status": "LIVE",
    "title": "Release notes May 2010",
    "published": "2010-05-14T09:03:00Z",
    "updated": "2010-05-14T09:14:35.202Z",
    "year": 2010,
    "dateFormatted": "May 14, 2010",
    "categories": [],
    "excerpt": "OK Let me first break down to everyone that the reason that I'm not able to update lately is because I actually exhausted bandwidth, still thank you for visiting my site. Now anyways here is the list of updates for site...",
    "thumbnail": null,
    "imageCount": 0,
    "commentCount": 0,
    "comments": [],
    "wordCount": 202,
    "readingTime": "2 min read",
    "content": "OK Let me first break down to everyone that the reason that I'm not able to update lately is because I actually exhausted bandwidth, still thank you for visiting my site. Now anyways here is the list of updates  for site<br /><br />Main pages<br /><br />    * Reprogrammed  some of the tags used for the page as well as refined some of my meat tags<br />    * pages are compressed<br />    * Re- aligned some of the divs used<br />    * Replaced Update Box,<br />    * answered most of the guestbook queries/ questions and complied with some of the constructive comments of people <br /><br />Pokemon Platinum<br /><br />    * Citation added at the bottom portion of ever page<br />    * Navigation re evaluated<br /><br />Pokemon Heart Gold and Soul Silver<br /><br />    * Revamped an split into section<br />    * Bag codes, Battle and encounter codes plus events codes are the new sections of the site<br />    * Added a New Navigation System<br />    * used the index box of platinum for the cluster of codes (but for now the the links are not yet available)<br />    * added a few codes that I accidentally deleted and forgot to put before<br />    * Citation added<br /><br />that its for now, I can wait to for Pokemon Black and White to be released"
  }
];
