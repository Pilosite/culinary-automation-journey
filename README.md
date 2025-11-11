# 🍔 Culinary Automation

**Where precision meets pressure — automate the art of fast food.**

A hybrid automation-strategy game merging kitchen engineering (Factorio-style) with tactical service management through dynamic contextual cards.

## 🎮 Tech Stack

- **Phaser 3** - Game engine (canvas rendering, physics, scenes)
- **React 18** - UI overlay system
- **TypeScript 5** - Type safety
- **Zustand** - State management
- **Tailwind CSS 4** - Styling
- **Vite 5** - Build tool & dev server

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Format code
npm run format
```

## 📁 Project Structure

```
src/
├── phaser/          # Phaser game engine code
│   ├── scenes/      # Game scenes (Boot, Design, Service)
│   ├── entities/    # Game objects (Chef, Customer, Station, Table)
│   └── systems/     # Core systems (Grid, Pathfinding, Recipes)
├── ui/              # React UI components (overlays, HUD, cards)
├── state/           # Zustand stores (game state, kitchen, dining, recipes)
├── data/            # JSON data files (recipes, stations, cards, customers)
└── sim/             # Simulation systems (recipe parser, scoring, reviews)
```

## 🎯 Game Design

See [`docs/culinary_automation_gdd.md`](docs/culinary_automation_gdd.md) for complete game design.

### Core Loop

1. **Configuration Phase** - Design kitchen & dining room layouts
2. **Simulation Mode** - Test automation without customers
3. **Service Phase** - Real-time service with automation + cards
4. **Review Phase** - AI-generated customer feedback & analytics

### Key Features

- **RimWorld-style unified view** (kitchen + dining visible at once)
- **Contextual card system** (actions based on restaurant state)
- **Kitchen automation** (Factorio-style recipe execution)
- **AI-powered reviews** (Anthropic Claude API)
- **Flow overlays** (toggle-based debugging like RimWorld)

## 📋 Development Roadmap

- [x] **Phase 0**: Foundation (Vite + Phaser + React setup)
- [ ] **Feature 1**: Kitchen Layout Design (grid, drag & drop)
- [ ] **Feature 2**: Recipe System (JSON-based recipes)
- [ ] **Feature 3**: Kitchen Automation (chef AI, task queue)
- [ ] **Feature 4**: Dining Room Layout
- [ ] **Feature 5**: Card System (contextual actions)
- [ ] **Feature 6**: Service Integration (kitchen ↔ dining)
- [ ] **Feature 7**: AI Reviews & Analytics

## 📜 License

ISC

## 👨‍💻 Authors

Antoine (WEnvision) + Claude (Anthropic)
