# Culinary Automation - Trailer Technique Spec

**Format:** Interactive Steam-style trailer (2-3 minutes)
**Style:** Pixel art isométrique (RimWorld/Stardew Valley vibes + ambiance rétro 80s)
**Objectif:** Montrer les 4 piliers de gameplay avec tooltips explicatifs

---

## 🎨 Direction Artistique

### Style Visuel
- **Pixel art isométrique** (pas full top-down, un angle à 30°)
- **Palette de couleurs**: Warm tones (oranges, rouges, jaunes) + Neon accents (80s vibes)
- **Résolution**: 64x64px par tile, scaled up 2x-3x pour le rendu
- **Influences**:
  - RimWorld (clarté des UI, système de grille)
  - Stardew Valley (charm pixel art)
  - Hotline Miami (neon 80s aesthetic)
  - Pizza Tower (énergie et dynamisme)

### Ambiance
- **Rétro-futuriste**: CRT scanlines, glow effects sur les néons
- **Color grading**: Légèrement saturé, contraste élevé
- **Animations**: Snappy et juicy (squash/stretch, particles, screen shake subtil)

### Assets à Générer
```
Stations de cuisine (isometric pixel art):
- Storage (frigo métallique avec néon bleu)
- Prep Table (planche à découper, couteaux, légumes)
- Grill (flammes animées, fumée)
- Plating (assiettes empilées, déco)

Personnages (16x16px sprites):
- Chef (toque blanche, animations: walk, chop, carry)
- Customers (4-5 variantes, animations: sit, eat, wait)

UI Elements:
- Cards (style trading card avec bordure néon)
- Tooltips (CRT monitor frame)
- Progress bars (style cassette audio)
- Buttons (boutons arcade cabinet)

Effets:
- Particle systems (steam, sparkles, smoke)
- Task flow arrows (animated dashed lines)
- Satisfaction stars (explosion effect)
```

---

## 🛠️ Stack Technique

### Option A: React + Motion (Recommandé pour rapidité)
**Pourquoi**: Ultra rapide à prototyper, déploiement instant, excellent pour UI/animations

```json
{
  "frontend": {
    "framework": "React 18 + Vite",
    "language": "TypeScript",
    "styling": "Tailwind CSS + custom pixel art theming",
    "animations": {
      "library": "Framer Motion",
      "effects": "CSS filters (CRT, glow)",
      "sprites": "React Spring pour les mouvements de sprites"
    }
  },
  "pixel_art_rendering": {
    "method": "PNG sprites + CSS scaling",
    "crisp_rendering": "image-rendering: pixelated",
    "sprite_sheets": "CSS animations pour les frames"
  },
  "audio": {
    "library": "Howler.js",
    "tracks": [
      "Lo-fi synthwave background music",
      "UI click sounds (arcade-style)",
      "Kitchen ambience (sizzle, chop)"
    ]
  }
}
```

**Avantages**:
- Setup en 30 minutes
- Hot reload pour itérer rapidement
- Facile de faire des tooltips/overlays
- Déploiement Vercel en 1 clic

**Inconvénients**:
- Pas un vrai game engine (mais on en a pas besoin)
- Animations complexes plus verboses

---

### Option B: Phaser 3 (Si tu veux du vrai pixel art game engine)
**Pourquoi**: Vrai moteur de jeu 2D, excellent pour pixel art et animations

```json
{
  "framework": "Phaser 3 + TypeScript",
  "tooling": "Vite + Phaser template",
  "asset_pipeline": "Texture Packer pour sprite sheets",
  "physics": "Arcade Physics (pas nécessaire mais fun)",
  "particles": "Phaser.Particles built-in"
}
```

**Avantages**:
- Système de sprites natif
- Animations smooth out-of-the-box
- Particle systems puissants
- Tweens/easing intégrés

**Inconvénients**:
- Plus long à setup
- Courbe d'apprentissage si nouveau
- UI overlays (tooltips) plus compliquées

---

### 🎯 Ma Recommandation: **Hybrid Stack**

```
Base: React + Framer Motion (pour structure et UI)
  ↓
Canvas layer: Pixi.js (pour pixel art sprites animés)
  ↓
Overlay: React components (tooltips, cards, stats)
```

**Tech stack finale**:
```json
{
  "core": "React 18 + TypeScript + Vite",
  "animations": "Framer Motion (UI) + Pixi.js (sprites)",
  "styling": "Tailwind CSS + custom 80s theme",
  "audio": "Howler.js",
  "deployment": "Vercel",
  "dev_time": "~2 weeks pour trailer complet"
}
```

**Pourquoi cette combo**:
1. **React + Framer** = UI/tooltips/transitions = facile
2. **Pixi.js** = Canvas layer pour pixel art sprites = performant
3. **Best of both worlds** = Flexibilité UI + rendu sprite pro

---

## 📐 Structure du Trailer

### Format: 7 Scènes Enchaînées

```typescript
const trailer = {
  duration: "2m 30s",
  mode: "auto-play OR manual navigation",
  scenes: [
    {
      id: 0,
      title: "Hook",
      duration: 8,
      content: "Culinary Automation - Design. Automate. Serve. Iterate.",
      visuals: "Logo + tagline + subtle kitchen background"
    },
    {
      id: 1,
      title: "🏗️ Base Building",
      duration: 25,
      content: "Design Your Dream Kitchen",
      tooltips: [
        "Drag & drop stations on the grid",
        "Plan efficient workflows",
        "Each recipe needs specific stations"
      ],
      animation: "Show grid -> place stations -> connect with arrows"
    },
    {
      id: 2,
      title: "⚙️ Automation",
      duration: 30,
      content: "Watch Your Kitchen Come to Life",
      tooltips: [
        "Tasks execute automatically",
        "Spot bottlenecks with flow overlays",
        "Optimize timing and placement"
      ],
      animation: "Tasks flow through stations, one gets bottlenecked (red glow)"
    },
    {
      id: 3,
      title: "🃏 Card-Based Service",
      duration: 30,
      content: "Manage the Chaos in Real-Time",
      tooltips: [
        "Contextual cards appear based on state",
        "Pause anytime to strategize",
        "Every decision matters"
      ],
      animation: "Split screen: kitchen auto + dining room cards, player plays 'Serve' card"
    },
    {
      id: 4,
      title: "🤖 AI Reviews",
      duration: 20,
      content: "Learn from Every Service",
      tooltips: [
        "AI analyzes your performance",
        "Get actionable suggestions",
        "Iterate and improve"
      ],
      animation: "Service ends -> stats appear -> AI review generates -> star rating"
    },
    {
      id: 5,
      title: "📈 Progression",
      duration: 20,
      content: "Build Your Restaurant Empire",
      tooltips: [
        "Unlock new restaurants and recipes",
        "Upgrade your equipment",
        "Compete for 5-star ratings"
      ],
      animation: "Show 3 restaurants (1 unlocked, 2 locked) -> equipment shop -> level up"
    },
    {
      id: 6,
      title: "CTA",
      duration: 7,
      content: "Join the Waitlist",
      visuals: "Email signup + social links"
    }
  ]
}
```

---

## 🎮 UX Flow

### Navigation
- **Auto-play mode** (default): Scènes avancent automatiquement après X secondes
- **Manual mode**: Boutons "Next" / "Previous" toujours visibles
- **Progress bar**: 7 dots en bas, current scene highlighted
- **Skip intro**: Bouton en haut à droite

### Tooltips Style
```
┌─────────────────────────┐
│  [?] Drag & Drop        │ <- Animated callout
│                         │
│  Place stations on the  │
│  grid to build your     │
│  kitchen layout.        │
│                         │
│  ↓ Try it below ↓       │
└─────────────────────────┘
```

**Design**:
- CRT monitor frame (green phosphor glow)
- Typewriter animation for text
- Pointing arrow to relevant UI element
- Fade in/out avec easing

### Interactive Elements
Chaque scène a 1-2 interactions légères:
- **Scene 1**: Drag une station sur la grille (pré-scriptée)
- **Scene 2**: Bouton Play/Pause sur la simulation
- **Scene 3**: Click une card pour la jouer
- **Scene 4**: Hover sur les suggestions
- **Scene 5**: Click sur un restaurant pour voir les détails

---

## 🎨 Asset Generation Plan

### Méthode 1: AI Generation (Midjourney/DALL-E)
**Prompts**:
```
"isometric pixel art kitchen station, storage refrigerator,
 metallic blue neon glow, rimworld style, 64x64px,
 transparent background, game asset"

"pixel art chef character sprite sheet, 16x16px,
 white chef hat, walking animation 4 frames,
 stardew valley style, top-down view"

"neon pink trading card UI frame, arcade cabinet style,
 glowing borders, 80s aesthetic, pixel art, transparent background"
```

**Outils**:
- Midjourney v6 (meilleur pour pixel art cohérent)
- Stable Diffusion + ControlNet (pour consistency)
- Aseprite (pour cleanup et animations)

### Méthode 2: Asset Packs (Plus rapide)
**Sources gratuites/payantes**:
- [Kenney.nl](https://kenney.nl/) - Énorme librairie gratuite
- [itch.io](https://itch.io/game-assets/free/tag-pixel-art) - Milliers d'assets gratuits
- [OpenGameArt](https://opengameart.org/) - CC0 license

**Pack recommandé**:
- "Tiny Kitchen" de Kenney (si existe)
- Ou combiner: isometric tiles + character sprites

### Méthode 3: Hybrid (Recommandé)
1. **Base assets**: Asset pack gratuit (Kenney)
2. **Custom elements**: AI generation pour logo, cards, UI
3. **Polish**: Aseprite pour animations et tweaks

---

## 🎵 Audio Design

### Music
**Style**: Synthwave lo-fi (ambiance 80s mais chill)
**Sources**:
- Uppbeat (royalty-free)
- Pixabay Music
- Ou générer avec [Suno AI](https://suno.ai/)

**Tracklist**:
- Main theme (loop 2m30s)
- Chill synthwave beat avec rhodes electric piano

### Sound Effects
**Nécessaires**:
- UI click (arcade button)
- Card play (whoosh + ding)
- Task complete (ding + sparkle)
- Station working (sizzle loop, chop chop)
- Ambience (light kitchen sounds)

**Sources**:
- [Freesound.org](https://freesound.org/)
- [Zapsplat](https://www.zapsplat.com/)
- Générer avec [ElevenLabs Sound Effects](https://elevenlabs.io/sound-effects)

---

## 📦 Deliverables

### Phase 0: Setup (1 session)
- [ ] Init Vite + React + TypeScript
- [ ] Setup Tailwind avec theme 80s custom
- [ ] Install Framer Motion + Pixi.js + Howler.js
- [ ] Create asset folders structure
- [ ] Design system (colors, fonts, spacing)

### Phase 1: Scene Framework (1 session)
- [ ] Scene container component
- [ ] Navigation system (auto-play + manual)
- [ ] Progress indicator
- [ ] Transition animations (fade/slide)
- [ ] Audio player wrapper

### Phase 2: Assets (2 sessions)
- [ ] Generate/source pixel art sprites
- [ ] Create sprite sheets (Aseprite)
- [ ] Export PNGs optimized
- [ ] Create UI frames (tooltips, cards)
- [ ] Integrate audio tracks

### Phase 3: Scene 1 - Base Building (2 sessions)
- [ ] Grid rendering (Pixi.js canvas)
- [ ] Drag & drop station (scripted)
- [ ] Tooltip callouts
- [ ] Workflow visualization

### Phase 4: Scene 2 - Automation (2 sessions)
- [ ] Task flow animation
- [ ] Bottleneck highlight effect
- [ ] Timeline playback controls

### Phase 5: Scene 3 - Card Game (2 sessions)
- [ ] Split view layout
- [ ] Card hand rendering
- [ ] Card play animation
- [ ] Dining room sprites

### Phase 6: Scene 4-6 (2 sessions)
- [ ] AI review screen
- [ ] Progression visualization
- [ ] CTA page with form

### Phase 7: Polish (1 session)
- [ ] CRT scanlines shader
- [ ] Neon glow effects
- [ ] Particle systems
- [ ] Sound integration

### Phase 8: Deploy (1 session)
- [ ] Optimize bundle size
- [ ] Vercel deployment
- [ ] Analytics (PostHog)
- [ ] OG image + SEO

---

## 🚀 Timeline

**Total: 2 weeks (part-time) ou 1 week (full-time)**

| Phase | Duration | Output |
|-------|----------|--------|
| 0. Setup | 3h | Project ready |
| 1. Framework | 4h | Scene system working |
| 2. Assets | 8h | All sprites/audio ready |
| 3. Scene 1 | 6h | Base building demo |
| 4. Scene 2 | 6h | Automation animation |
| 5. Scene 3 | 6h | Card game demo |
| 6. Scenes 4-6 | 6h | Reviews + Progression + CTA |
| 7. Polish | 4h | Juice + effects |
| 8. Deploy | 2h | Live trailer |

**Total: ~45 hours**

---

## 💰 Coût Estimé

### Assets
- **AI generation**: $0-30 (Midjourney 1 mois)
- **Asset packs**: $0-50 (si besoin de premium)
- **Music**: $0 (royalty-free)
- **SFX**: $0 (freesound)

### Hosting
- **Vercel**: $0 (free tier suffit)
- **Domain**: $12/an (optionnel)

### Total: ~$0-100 pour un trailer pro

---

## 🎯 Success Metrics

### Engagement
- [ ] Average watch time > 1m 30s
- [ ] 70%+ reach scene 3
- [ ] 50%+ complete full trailer

### Conversion
- [ ] 10%+ signup rate (email)
- [ ] 100+ shares on social media
- [ ] Featured on /r/IndieGaming or /r/WebGames

### Feedback
- [ ] "Which scene excited you most?" poll
- [ ] Heatmap tracking (where people drop off)
- [ ] Comments analysis

---

## 🤔 Prêt à Commencer ?

**Option 1**: Setup le projet maintenant (Phase 0)
**Option 2**: Mockup Figma rapide d'abord (2h)
**Option 3**: Générer les assets pixel art en premier

Qu'est-ce qui te tente ? On peut attaquer Phase 0 direct si tu veux !
