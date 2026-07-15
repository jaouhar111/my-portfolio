# Final-Fantasy × Hextech art prompts — Projects & Compétences

Splash-art style that matches the League-of-Legends/hextech site (dark navy-black
base, hextech **gold** `#c8aa6e`, **teal** energy `#0ac8b9`, engraved fantasy feel).
Painterly Final Fantasy key-art, not photos, not UI screenshots.

**Rules for every image:** no text, no letters, no logos, no watermark, no human
faces / no real people. Cinematic, symbolic, atmospheric.

---

## 🎨 Shared STYLE block (paste at the end of every prompt)

```
Style: Final Fantasy splash key-art, painterly digital illustration, high-fantasy
meets magitek sci-fi, dramatic cinematic lighting, volumetric god rays, crystalline
detail, epic scale. Colour palette: deep navy-black background, hextech gold
(#c8aa6e) and warm cream-gold highlights, glowing teal energy (#0ac8b9) accents,
subtle ember particles and floating light motes. Ornate gold filigree, arcane
geometry, luminous energy conduits. Rich, moody, premium. No text, no logos, no
human faces, no watermark.
```

Recommended settings: **16:9** for projects, **1:1** for compétences. High detail /
quality. If your tool supports it, add `--ar 16:9` (projects) or `--ar 1:1` (skills).

---

## 🗂️ PROJECTS (16:9 landscape — used as the card artwork)

### 1 — Fides Project · *strategy & optimisation*
> A grand celestial strategist's sanctum floating above a radiant city of light.
> A colossal circular war-table of glowing golden geometry hovers in the centre,
> lines of teal energy connecting constellation-like nodes that rise upward as
> ascending light-graphs. Golden filigree arches frame the scene, arcane runes
> orbiting slowly. A sense of clarity, growth and mastery over a complex kingdom.
> *(+ STYLE block)*
> **Save as:** `fidesproject-art.jpg`

### 2 — TourVente · *travel & commerce*
> A majestic hextech airship sailing between floating fantasy islands at golden
> hour, trailing teal energy vapor. Below, a luminous marketplace-caravan route
> winds across the isles, lanterns and gold coins of light glinting. Distant
> waterfalls of light spill off the islands. Adventure, journey and trade across a
> breathtaking sky-realm. *(+ STYLE block)*
> **Save as:** `tourvente-art.jpg`

### 3 — DentalCare · *healing & restoration*
> A serene temple of restoration bathed in soft ivory-and-gold light, a large
> radiant healing crystal floating at its heart pulsing with gentle teal-white
> "cure magic" energy. Pristine marble arches, calm reflecting water, protective
> golden runic circles glowing on the floor. A sanctuary of purity, care and
> renewal (white-mage restoration aesthetic — no medical or dental objects).
> *(+ STYLE block)*
> **Save as:** `dentalcare-art.jpg`

---

## ⚔️ COMPÉTENCES (1:1 square — one crest/scene per category)

### 1 — Back-end · *the magitek core*
> A vast subterranean reactor hall — the beating engine of a magitek fortress.
> Enormous interlocking golden gears and glowing energy conduits, a central molten
> teal-gold core pulsing with power, pipes of light channeling energy upward.
> Foundations, raw power, the hidden machinery that holds a world together.
> *(+ STYLE block)*
> **Save as:** `skill-backend.jpg`

### 2 — Front-end · *the cathedral of light*
> A luminous stained-glass cathedral of the interface — elegant floating runic
> panels of gold and teal light arranged like an artisan's altar, refracted
> rainbow-gold light through crystalline glass, graceful filigree frames. Craft,
> elegance, the beautiful surface presented to the world. *(+ STYLE block)*
> **Save as:** `skill-frontend.jpg`

### 3 — Bases de données · *the crystal archive*
> An infinite crystalline vault-library, towering shelves of glowing memory-crystal
> shards holding data as captured light, ordered and eternal. A single central
> teal data-crystal levitates, golden index-runes circling it. Knowledge, order,
> the vault of all that is remembered. *(+ STYLE block)*
> **Save as:** `skill-databases.jpg`

### 4 — Intelligence artificielle · *the arcane oracle*
> An awakened arcane oracle: a great floating crystal-orb / neural constellation
> alive with pulsing teal-and-gold energy, threads of light forming a thinking
> web of stars around it, ember motes drifting. Prophecy, sentient intelligence,
> augmented insight. *(+ STYLE block)*
> **Save as:** `skill-ai.jpg`

### 5 — Outils · *the artificer's forge*
> A master artificer's workshop suspended in gold light — enchanted hextech
> instruments, glowing blueprints and rune-etched gadgets floating around a
> central anvil of light, sparks of teal energy. Mastery of instruments, the craft
> behind the craft. *(+ STYLE block)*
> **Save as:** `skill-tools.jpg`

---

## 📦 After you generate them

Drop the files in `website/public/img/`. Then tell me and I'll wire them in:

- **Projects** → update `website/src/data/projectImages.js` so each card shows its
  FF art (replacing/adding to the current screenshots).
- **Compétences** → I'll add the crest art to the command-menu panel (art shown
  beside the active skill category) and/or as a framed emblem per menu item.

Keep filenames exactly as above so the wiring is one step.
```

---

## 🗺️ Carte de quête « Formation » — version PROPRE (pour l'anim scroll)

Régénérer **la même** carte de sélection de niveau, MAIS sans personnage ni texte,
pour que le perso animé (GSAP) puisse parcourir le chemin au scroll.

```
A JRPG world-map level-select screen: three floating islands in a sea of golden
sunlit clouds at golden hour, painterly Final Fantasy style. Bottom-centre: a small
floating isle with a single lush green tree. Right side: a floating island with
ancient Greek stone ruins and columns on a circular plaza. Top-centre: a majestic
gothic celestial citadel with glowing blue crystals, backlit by a radiant sun. A
single continuous glowing golden light-path/trail winds and connects the three
islands from bottom to top. Warm cream-and-gold palette, volumetric god rays,
dreamy atmospheric clouds, epic scale, cinematic. 16:9.

NEGATIVE / DO NOT INCLUDE: no characters, no people, no human figure, no silhouette,
no text, no letters, no words, no labels, no numbers, no UI, no buttons, no HUD,
no watermark, no logo.
```

Réglages : **16:9**, haute qualité. Garde **la même composition/caméra** et **le
chemin doré** (le perso marche dessus). Une fois généré → dépose-le en
`website/public/img/roadmap-map.jpg` (remplace l'actuel) et dis-moi ; je recadre/
optimise et j'ajuste les positions des nœuds si les îles ont bougé.

---

## 🏝️ Îles flottantes des PROJETS — PNG fond transparent

Une île par projet, **fond transparent (PNG alpha)**, sur laquelle vient se poser le
screenshot du projet. L'île doit rester surtout une plateforme (roche + verdure),
peu de structure pour ne pas gêner le screenshot.

**Base commune (à coller dans chaque prompt) :**
```
A single small floating fantasy island isolated on a FULLY TRANSPARENT background
(PNG with alpha), painterly Final Fantasy style, warm golden-hour lighting. A chunk
of rock with a lush grassy top and roots/vines hanging beneath, faint glowing golden
runes along the rim, a few tiny floating light motes. Centered object.
NEGATIVE: no background, no sky, no clouds, no ground, no text, no letters, no
watermark, no characters.
```

- **Fides Project** → ajoute : *"a small elegant golden observatory pavilion / strategist's dais at the back of the island."* → `island-fides.png`
- **TourVente** → ajoute : *"a tiny wooden airship-mooring dock and a small market tent at the back."* → `island-tourvente.png`
- **DentalCare** → ajoute : *"a small serene white marble shrine with a soft glowing pale-blue crystal at the back."* → `island-dentalcare.png`

Réglages : format **carré ou 4:3**, **fond transparent** obligatoire (PNG). Dépose-les
dans `website/public/img/`, puis renseigne les chemins dans
`website/src/data/islandImages.js` (ou dis-moi, je le fais). Tant que c'est vide, l'île
SVG dessinée reste affichée.
