# Crystal Archive — briefs de génération d'assets

Direction artistique unique du portfolio, inspirée du langage visuel Final Fantasy :
fond bleu-nuit profond, cristal cyan comme couleur d'énergie, or vieilli comme
couleur cérémonielle, typo gravée type Trajan.

**Palette à respecter dans tous les prompts**

| Rôle | Hex |
|---|---|
| Fond | `#05060d` → `#16203f` |
| Cristal (accent principal) | `#6fe3ff` |
| Or (accent secondaire) | `#e6c489` |
| Éther (violet, rare) | `#9d86ff` |

**Négatif commun à ajouter partout :**
`no text, no letters, no watermark, no logo, no people, no faces, no anime characters, no UI mockup, not oversaturated, no orange sunset, no green fantasy grass`

---

## 1. Vidéo de fond — `website/public/bg.mp4` ⭐ prioritaire

Remplace la boucle actuelle (îles dans des nuages dorés) qui tire vers le doré/chaud
et casse la palette froide du reste du site.

**Format : 1920×1080, 10–12 s, boucle parfaite, mouvement très lent.**

```
Ultra slow cinematic drift over an endless sea of clouds at deep night, seen from
above. Colossal translucent crystal shards float in the sky, catching faint cyan
light from within. Volumetric god rays cut through thin mist. Distant monolithic
silhouettes barely visible in the haze. Colour palette strictly deep midnight blue
(#05060d to #16203f) with cyan crystal highlights (#6fe3ff) and a single faint
warm gold rim (#e6c489). Fine film grain, anamorphic depth of field, 35mm.
Extremely slow lateral camera drift, seamless loop, no cuts.
```

Après génération, réencoder pour le web :

```bash
ffmpeg -i source.mp4 -an -c:v libx264 -crf 30 -preset slow \
  -vf scale=1280:-2 -pix_fmt yuv420p -movflags +faststart \
  website/public/bg.mp4
```

Puis extraire l'affiche (poster) de la première image :

```bash
ffmpeg -i website/public/bg.mp4 -vframes 1 -q:v 3 website/public/img/hero-islands.jpg
```

---

## 2. Carte du parcours — `website/public/img/roadmap-map.webp`

Remplace la carte JRPG colorée actuelle, qui est affichée à 16 % d'opacité en
mode luminosité parce qu'elle jure avec le fond sombre. Une carte pensée sombre
dès le départ rendra bien mieux.

**Format : 2048×1152 (16:9).**

```
Ancient celestial star chart engraved on dark blue vellum, seen flat from above.
Constellation lines and orbital rings drawn in thin luminous cyan ink (#6fe3ff),
compass rose and border ornaments in aged gold leaf (#e6c489). Faint topographic
contours of an unknown continent underneath. Deep midnight blue parchment
(#05060d). Extremely fine engraved linework, cartography, high detail, symmetrical
composition, subtle paper grain, no colour outside the palette.
```

Conversion :

```bash
ffmpeg -i source.png -c:v libwebp -quality 80 website/public/img/roadmap-map.webp
```

---

## 3. Image Open Graph — `website/public/og.jpg`

Actuellement générée automatiquement à partir du poster : ça fonctionne mais ce
n'est pas une vraie carte de partage.

**Format : 1200×630 exactement.**

```
Cinematic key art, wide 1200x630 composition, large empty space on the left third
for typography. A single colossal crystal shard floating in a dark blue void,
lit from within in cyan (#6fe3ff), thin gold ornamental frame near the edges
(#e6c489), volumetric mist at the base, deep midnight background (#05060d).
Film grain, dramatic rim light, minimal, elegant, no text.
```

Le titre et le nom seront ajoutés ensuite (le tiers gauche reste vide exprès).

---

## 4. Couvertures de projets

Les trois couvertures sont en place (`paddockco-cover.webp`, `fidesproject-cover.webp`,
`dentalcare-cover.webp`), toutes issues de captures réelles.

⚠️ **Ne jamais générer une fausse interface avec une IA pour un aperçu de projet.**
Un jury et un recruteur attendent une capture réelle ; une UI inventée présentée
comme un aperçu produit se repère et se retourne contre toi. Pour un nouveau
projet, capture le site puis :

```bash
ffmpeg -i capture.png -vf scale=1600:-2 -c:v libwebp -quality 82 \
  website/public/img/<projet>-cover.webp
```

Format cible : **16:10** (la carte projet est en `aspect-ratio: 16 / 10`,
cadrage `object-position: top center`). Puis renseigner le chemin dans
`website/src/data/projectImages.js`. Une entrée vide affiche le sceau de cristal
gravé — un état volontaire, pas un trou.

---

## 5. Ambiance sonore — `website/public/ambient.mp3` (optionnel)

Le bouton son n'apparaît **que si ce fichier existe et est bien servi en audio/mpeg** —
aucun bouton mort si tu ne le mets pas.

Cherche une nappe d'ambiance libre de droits (Pixabay Music, Free Music Archive) :
*« dark ambient drone, crystal cave, cinematic pad, loopable »*. Vise 60–90 s,
boucle propre, puis :

```bash
ffmpeg -i source.wav -c:a libmp3lame -b:a 96k website/public/ambient.mp3
```

Le volume est déjà plafonné à 28 % et la lecture est strictement opt-in.

---

## Rappel : ce que le code attend

| Fichier | Utilisé par |
|---|---|
| `public/bg.mp4` | fond vidéo, chargé après le préloader |
| `public/img/hero-islands.jpg` | poster du fond (avant chargement vidéo) |
| `public/img/roadmap-map.webp` | fond de la section Parcours |
| `public/img/fidesproject-cover.webp` | projet Fides |
| `public/img/dentalcare-cover.webp` | projet DentalCare |
| `public/img/paddockco-cover.webp` | projet PADDOCK///CO |
| `public/og.jpg` | partage social (1200×630) |
| `public/ambient.mp3` | bouton ambiance *(optionnel)* |
| `public/favicon.svg` | onglet — déjà refait en cristal |
