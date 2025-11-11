# Culinary Automation - Web Development Plan

**Approche**: Feature-driven progressive (comme Godot, en mieux)
**Stack**: Phaser 3 + React + TypeScript + Zustand
**MVP Goal**: Un service complet jouable (kitchen + dining room)

---

## Stack Technique

```json
{
  "phaser": "^3.70.0",
  "react": "^18.2.0",
  "typescript": "^5.3.0",
  "vite": "^5.0.0",
  "zustand": "^4.4.0",
  "immer": "^10.0.0",
  "framer-motion": "^10.16.0",
  "easystarjs": "^0.4.4",
  "seedrandom": "^3.0.5",
  "tailwindcss": "^4.0.0"
}
```

---

## Structure Projet (Simplifiée)

```
src/
├── phaser/
│   ├── scenes/
│   │   ├── BootScene.ts
│   │   ├── DesignScene.ts    # Feature 1 + 4
│   │   └── ServiceScene.ts   # Feature 6
│   ├── entities/
│   │   ├── Station.ts
│   │   ├── Chef.ts
│   │   ├── Table.ts
│   │   └── Customer.ts
│   └── systems/
│       ├── GridSystem.ts
│       ├── PathfindingSystem.ts
│       └── RecipeProcessor.ts # Feature 3
│
├── ui/                        # React overlays
│   ├── DesignUI.tsx          # Palettes équipements
│   ├── CardHand.tsx          # Feature 5
│   ├── ServiceHUD.tsx
│   └── ReviewPanel.tsx       # Feature 7
│
├── state/
│   ├── gameStore.ts
│   ├── kitchenStore.ts
│   ├── diningStore.ts
│   └── recipeStore.ts        # Feature 2
│
├── data/
│   ├── recipes/              # Feature 2
│   │   ├── burger.json
│   │   ├── fries.json
│   │   └── salad.json
│   ├── stations.json
│   └── cards.json
│
└── sim/
    ├── recipeParser.ts       # Feature 3
    ├── scoring.ts            # Feature 7
    └── reviewTemplates.ts    # Feature 7
```

---

## Phase 0: Foundation (Week 1)

**Goal**: Infrastructure de base opérationnelle

### Tasks
- [x] Archive Godot prototype
- [x] Update CLAUDE.md
- [ ] `npm create vite@latest` (React + TS)
- [ ] Install deps (Phaser, Zustand, Tailwind, etc.)
- [ ] Setup ESLint + Prettier
- [ ] Create PhaserGame.tsx wrapper
- [ ] BootScene minimal (black canvas)
- [ ] Test Phaser canvas + React overlay

### Deliverable
```bash
npm run dev
# → Phaser canvas noir + React "Hello" overlay
```

---

## Feature 1: Design du Restaurant - Layout Cuisine (Week 2-3)

**Goal**: Créer sa cuisine en plaçant équipements sur grille

### Gameplay Complet
1. **Grille visible** (1m×1m cells)
   - **MVP Dimensions**: 15×12 total (180 cells)
   - **Cuisine**: ~6×8 zone (gauche)
   - **Salle**: ~9×12 zone (droite)
2. **Palette d'équipements** (sidebar React):
   - Storage (1×1)
   - Grill (2×1)
   - Fryer (1×1)
   - Prep Table (1×1)
   - Plating Station (1×1)
   - Sink (1×1)
3. **Drag & drop** depuis palette → grille
4. **Snap to grid** avec feedback visuel:
   - Vert = placement valide
   - Rouge = bloqué (collision ou bloque passage)
5. **Rotation** (R key, 90° par clic)
6. **Suppression** (clic droit ou Delete key)
7. **Validation layout**:
   - Au moins 1 storage
   - Au moins 1 plating station
   - Chemins libres pour pathfinding
8. **Save/Load** (localStorage)

### Tech Tasks
- [ ] `GridSystem.ts` (render grid, cell highlighting)
- [ ] `DesignScene.ts` (Phaser scene)
- [ ] `DesignUI.tsx` (React sidebar avec palette)
- [ ] Zustand `kitchenStore` (equipment positions)
- [ ] Station entities (Grill, Fryer, etc. avec sprites)
- [ ] Drag & drop logic (Phaser input + React state sync)
- [ ] Collision detection (equipment + pathfinding test)
- [ ] Save/load system (JSON serialization)

### Data Needed
```json
// data/stations.json
{
  "grill": {
    "name": "Grill",
    "size": [2, 1],
    "sprite": "grill.png",
    "supportedActions": ["GRILL", "TOAST"]
  }
}
```

### Deliverable
- Placer 5 stations dans cuisine
- Sauvegarder layout
- Recharger layout au refresh

---

## Feature 2: Création de Recettes (Week 3)

**Goal**: Définir recettes classiques avec steps détaillés

### Gameplay Complet
1. **Format recette JSON** (ingrédients + steps)
2. **3 recettes initiales**:
   - **Burger** (bun, patty, lettuce, tomato, cheese)
   - **Fries** (potato → cut → fry → season)
   - **Salad** (lettuce, tomato, cucumber, dressing)
3. **Chaque step modélisé**:
   - Ingrédient source
   - Action (GET, CHOP, GRILL, FRY, MIX, PLATE)
   - Station requise
   - Durée (secondes)
   - Output (ingrédient transformé)
4. **Validation schema** (Zod)

### Tech Tasks
- [ ] Définir `Recipe` type (TypeScript interface)
- [ ] Créer `burger.json`, `fries.json`, `salad.json`
- [ ] Parser JSON → Recipe object
- [ ] Zod schema validation
- [ ] `recipeStore` (Zustand) pour gérer recettes actives
- [ ] UI pour voir recette (debug panel, optionnel)

### Data Schema
```typescript
interface Recipe {
  id: string
  name: string
  ingredients: string[]
  steps: RecipeStep[]
  targetTime: number // secondes
  price: number
}

interface RecipeStep {
  action: 'GET' | 'CHOP' | 'GRILL' | 'FRY' | 'MIX' | 'PLATE'
  ingredient: string
  station: string // station type required
  duration: number // seconds
  output?: string // transformed ingredient
}
```

### Example: `burger.json`
```json
{
  "id": "burger",
  "name": "Classic Burger",
  "ingredients": ["bun", "patty", "lettuce", "tomato", "cheese"],
  "steps": [
    { "action": "GET", "ingredient": "bun", "station": "storage", "duration": 5 },
    { "action": "TOAST", "ingredient": "bun", "station": "grill", "duration": 45, "output": "toasted_bun" },
    { "action": "GET", "ingredient": "patty", "station": "storage", "duration": 5 },
    { "action": "GRILL", "ingredient": "patty", "station": "grill", "duration": 240, "output": "cooked_patty" },
    { "action": "GET", "ingredient": "lettuce", "station": "storage", "duration": 3 },
    { "action": "GET", "ingredient": "tomato", "station": "storage", "duration": 3 },
    { "action": "CHOP", "ingredient": "tomato", "station": "prep", "duration": 15, "output": "sliced_tomato" },
    { "action": "GET", "ingredient": "cheese", "station": "storage", "duration": 3 },
    { "action": "PLATE", "ingredient": "all", "station": "plating", "duration": 30, "output": "burger" }
  ],
  "targetTime": 315,
  "price": 9.99
}
```

### Deliverable
- 3 recettes validées et chargées en mémoire
- Peut afficher steps d'une recette dans console

---

## Feature 3: Processing de Recette - Automation (Week 4-5)

**Goal**: Chef exécute automatiquement une recette dans la cuisine

### Gameplay Complet
1. **Button "Cook Burger"** (debug, UI React)
2. **Recipe → Task Queue**:
   - Parser steps → créer Task pour chaque step
   - Task = { type, ingredient, station, duration }
3. **Chef autonome**:
   - Idle → prend 1ère task
   - Pathfinding A* vers station requise
   - Execute action (animation + timer)
   - Output → inventory ou plating station
   - Repeat jusqu'à recette complète
4. **Task Queue visible** (debug overlay):
   - Pending tasks
   - Current task
   - Progress bar per task
5. **Station FSM** (Finite State Machine):
   - IDLE → WORKING → COMPLETE → IDLE
   - Visual feedback (glow, progress bar)
6. **Quality scoring local**:
   - Timing (±10% = perfect, ±25% = ok)
   - Temperature (serve <2min = hot)
   - Freshness (ingredients <1 day old)
7. **Expo station**: Dish ready signal

### Tech Tasks
- [ ] `RecipeProcessor.ts` (steps → task queue)
- [ ] `TaskQueue` system (priority queue, Zustand store)
- [ ] `Chef.ts` entity (sprite, FSM, inventory)
- [ ] `PathfindingSystem.ts` (easystarjs A*)
- [ ] **Collision Rules** (configurable settings):
  - 2 characters on same cell: Movement slowed by factor 2 (default, adjustable)
  - 3+ characters on same cell: Blocked, must pathfind around
  - Apply cell weight multiplier in A* pathfinding
- [ ] Station FSM (IDLE/WORKING states)
- [ ] Action execution (timers, animations)
- [ ] Progress bars (Phaser graphics)
- [ ] Local quality scoring (formulas in `scoring.ts`)
- [ ] Expo station (completed dish storage)

### State Machine (Station)
```typescript
type StationState = 'IDLE' | 'WORKING' | 'COMPLETE'

class Station {
  state: StationState = 'IDLE'
  currentTask: Task | null = null
  timer: number = 0

  update(delta: number) {
    if (this.state === 'WORKING') {
      this.timer += delta
      if (this.timer >= this.currentTask.duration * 1000) {
        this.completeTask()
      }
    }
  }

  completeTask() {
    this.state = 'COMPLETE'
    // Emit event, update chef inventory
  }
}
```

### Deliverable
- Click "Cook Burger"
- Chef walks to storage → grill → prep → plating
- Burger appears at expo station (completed)
- Quality score displayed (e.g., "8.5/10")

---

## Feature 4: Design du Restaurant - Layout Salle (Week 6)

**Goal**: Disposer tables et décor dans la salle à manger

### Gameplay Complet
1. **Même grille** que cuisine (vue unifiée RimWorld-style)
2. **Palette de meubles** (React sidebar):
   - Tables (2-seat, 4-seat, 6-seat)
   - Décor (plants, posters)
   - Comptoir (pour serveurs)
3. **Drag & drop tables** sur grille
4. **Snap to grid** + rotation
5. **Validation**:
   - Au moins 2 tables
   - Chemins d'accès libres (customers + servers)
6. **Ambiance score** preview:
   - Propreté (tables)
   - Décor bonus
   - Espacement (confort)
7. **Save/load** avec layout cuisine

### Tech Tasks
- [ ] Extend `DesignScene` pour dining room
- [ ] `Table.ts` entity (states: AVAILABLE, OCCUPIED, DIRTY)
- [ ] Decor items (static sprites)
- [ ] Ambiance calculation (formula)
- [ ] UI toggle: Kitchen ↔ Dining ↔ Both views
- [ ] Save dining layout avec kitchen layout

### Data Needed
```json
// data/tables.json
{
  "table_2": {
    "name": "2-Seat Table",
    "size": [1, 1],
    "capacity": 2,
    "sprite": "table_2.png"
  }
}
```

### Deliverable
- Placer 5 tables dans salle
- Voir ambiance score (e.g., "7.5/10")
- Sauvegarder layout complet (kitchen + dining)

---

## Feature 5: Gameplay Salle - Cartes Contextuelles (Week 7-8)

**Goal**: Gérer salle à manger via cartes d'actions

### Gameplay Complet
1. **Customer arrive** (spawn aléatoire)
   - État: WAITING (patience timer démarre)
2. **Carte apparaît** (React UI):
   - "Seat Customer [Party of 2]"
   - Click → server walks to customer → seats at table
3. **Customer seated**:
   - Carte "Take Order [Table 3]"
   - Click → server approaches → customer orders dish
   - Order sent to kitchen (trigger Feature 3)
4. **Dish ready at expo**:
   - Carte "Serve [Burger] to Table 3"
   - Click → server picks up → delivers
5. **Customer eating** (no cards, auto)
6. **Customer done**:
   - Carte "Process Payment [Table 3]"
   - Click → server collects tip → customer leaves
7. **Table dirty**:
   - Carte "Clean Table 3"
   - Click → server cleans → table AVAILABLE
8. **Cartes dynamiques**:
   - Apparaissent selon état du restaurant
   - Disparaissent quand condition plus valide
9. **Queue system**:
   - Drag cards pour réordonner
   - Server execute in order

### Tech Tasks
- [ ] `Customer.ts` entity (FSM: WAITING → SEATED → ORDERING → EATING → PAYING → LEAVING)
- [ ] Customer spawner (Poisson distribution)
- [ ] `CardHand.tsx` (React component)
- [ ] Card generation logic (based on game state)
- [ ] Zustand `cardStore` (available cards)
- [ ] Server entity (executes card actions)
- [ ] Card actions implementation:
  - SEAT_CUSTOMER
  - TAKE_ORDER
  - SERVE_DISH
  - PROCESS_PAYMENT
  - CLEAN_TABLE
- [ ] Drag & drop card queueing (Framer Motion)
- [ ] Patience system (decreases over time)
- [ ] Visual feedback (customer mood: happy/neutral/angry)

### State Machine (Customer)
```typescript
type CustomerState = 'WAITING' | 'SEATED' | 'ORDERING' | 'EATING' | 'PAYING' | 'LEAVING'

class Customer {
  state: CustomerState = 'WAITING'
  patience: number = 100
  satisfaction: number = 10
  order: Recipe | null = null

  update(delta: number) {
    if (this.state === 'WAITING' || this.state === 'SEATED') {
      this.patience -= delta * 0.1 // decrease patience
      if (this.patience < 30) this.mood = 'angry'
    }
  }
}
```

### Deliverable
- Customer spawns
- Card "Seat Customer" appears
- Click card → server seats customer
- Card "Take Order" appears
- Click → customer orders burger
- Kitchen cooks (Feature 3)
- Card "Serve Burger" appears when ready
- Complete flow: seat → order → serve → pay → clean

---

## Feature 6: Service Complet - Échanges Cuisine/Salle (Week 9-10)

**Goal**: Un service complet avec automation cuisine + management salle

### Gameplay Complet
1. **Phase Configuration** (features 1+4):
   - Design kitchen + dining layouts
   - Validation layouts
   - Click "Start Service"
2. **Phase Service** (real-time pausable):
   - Time flows (2h game time = 5min real time)
   - Kitchen automation active (Feature 3)
   - Customers arrivent (Feature 5)
   - Cards apparaissent dynamiquement
   - Player gère salle via cards
3. **Pause System**:
   - **Spacebar** = pause/unpause
   - **Auto-pause triggers** (optionnel):
     - New customer arrival (tutorial mode)
     - Dish ready at expo
     - Customer patience <20% (warning)
   - **During pause**:
     - Queue multiple cards
     - Preview outcomes
     - Plan next moves
4. **Échanges Cuisine → Salle**:
   - Order taken → kitchen starts cooking
   - Dish ready signal → "Serve" card appears
   - Server picks up from expo → delivers to table
5. **Metrics live**:
   - Customers served
   - Revenue
   - Average satisfaction
   - Time elapsed

### Tech Tasks
- [ ] `ServiceScene.ts` (main game scene)
- [ ] Phase manager (CONFIG → SERVICE → REVIEW)
- [ ] Pause system (timeline control)
- [ ] Auto-pause triggers (configurable)
- [ ] Kitchen ↔ Dining communication:
  - Order queue (dining → kitchen)
  - Dish ready event (kitchen → dining)
- [ ] ServiceHUD.tsx (React):
  - Timer (game time)
  - Metrics (customers, revenue)
  - Pause button
- [ ] Card preview system (show expected outcome)
- [ ] Multiple server support (queue distribution)

### Timeline System
```typescript
interface GameStore {
  phase: 'CONFIG' | 'SERVICE' | 'REVIEW'
  isPaused: boolean
  gameTime: number // seconds
  serviceStartTime: number
  serviceDuration: number // 7200s (2h)

  pause() { this.isPaused = true }
  unpause() { this.isPaused = false }

  update(delta: number) {
    if (!this.isPaused && this.phase === 'SERVICE') {
      this.gameTime += delta
    }
  }
}
```

### Deliverable
- Start service
- 3 customers arrive over 2 minutes
- Kitchen cooks 3 burgers automatically
- Player manages seating, ordering, serving via cards
- Pause works (queue multiple actions during pause)
- Service ends after 2h game time (or all customers served)

---

## Feature 7: Fin de Service - Review & Analytics (Week 11-12)

**Goal**: Évaluation post-service avec feedback clients

### Gameplay Complet
1. **Service ends** → transition to ReviewScene
2. **Service Summary**:
   - Customers served
   - Total revenue
   - Tips collected
   - Average satisfaction (0-10)
   - Star rating (0-5, formula: satisfaction/2)
3. **Customer Reviews** (template-based MVP):
   - 3-5 reviews displayed
   - Google review style (text + stars)
   - Based on satisfaction score:
     - ≥8.0 → "Great burger, fast service!"
     - 5.0-7.9 → "Decent food, a bit slow."
     - <5.0 → "Waited forever. Food was cold."
   - Customer profile affects tone (Chill Chris vs Critic Carla)
4. **Metrics Detailed**:
   - Average wait time per customer
   - Kitchen efficiency (tasks completed vs failed)
   - Table turnover rate
5. **Simple Heatmap** (bonus):
   - Where chefs spent time (red = high traffic)
   - Identify bottlenecks visually
6. **Actions**:
   - "Retry Same Layout" (reload layout, new service)
   - "Redesign Restaurant" (back to config phase)
   - "Continue Campaign" (reputation update, next tier)

### Tech Tasks
- [ ] `ReviewScene.ts` or React panel
- [ ] Service analytics collection:
  - Log customer events (seated, served, paid)
  - Calculate metrics (avg wait, satisfaction, etc.)
- [ ] `scoring.ts` formulas:
  - Quality score (timing, temp, freshness)
  - Satisfaction score (quality + wait time + ambiance)
- [ ] `reviewTemplates.ts` (basic template system):
  - High/Medium/Low satisfaction templates
  - Random selection from pool
- [ ] Customer profile types (3 archetypes):
  - Chill Chris (forgiving)
  - Speed Demon Sam (impatient)
  - Critic Carla (critical)
- [ ] ReviewPanel.tsx (React):
  - Star rating display
  - Review cards layout
  - Metrics table
- [ ] Simple heatmap (optional):
  - Track chef positions over time
  - Render red overlay on high-traffic areas
- [ ] Retry/Redesign buttons (navigation)

### Review Template Logic
```typescript
function generateReview(satisfaction: number, profile: string): string {
  const rating = Math.round(satisfaction / 2)

  const templates = {
    high: [
      "Great burger, fast service!",
      "Perfectly cooked, hot and fresh.",
      "Quick lunch, exactly what I needed."
    ],
    medium: [
      "Decent food, a bit slow.",
      "Burger was okay, fries were cold.",
      "Service could be faster."
    ],
    low: [
      "Waited forever. Food was cold.",
      "Very disappointed. Slow service.",
      "Not worth the wait."
    ]
  }

  const category = rating >= 4 ? 'high' : rating >= 3 ? 'medium' : 'low'
  return templates[category][Math.floor(Math.random() * templates[category].length)]
}
```

### Deliverable
- Service ends
- See "4.2 ★" average rating
- See 3 customer reviews (template-based, realistic tone)
- Metrics: "5 customers served, $47.50 revenue, avg 8min wait"
- Click "Retry" → restart service with same layout
- Click "Redesign" → back to config phase

---

## Post-MVP: V2 Features (Future)

### AI Integration (Backend Required)
- [ ] FastAPI backend setup
- [ ] Anthropic Claude API integration
- [ ] Replace template reviews with AI-generated
- [ ] AI dish evaluation (quality analysis)
- [ ] Error handling (timeout, retry, fallback)

### Advanced Features
- [ ] Simulation Mode (pre-service testing)
- [ ] Flow Overlays (F1-F5 debug layers)
- [ ] Replay System (timeline scrubber)
- [ ] Tutorial (5-phase onboarding)
- [ ] Reputation system (progression)
- [ ] Campaign mode (unlock recipes/equipment)
- [ ] Multiple difficulty levels

---

## Immediate Next Steps (This Week)

1. **Setup Vite project**:
   ```bash
   cd /home/antoine/repos/cooking_journey-1
   npm create vite@latest . -- --template react-ts
   npm install
   ```

2. **Install dependencies**:
   ```bash
   npm install phaser zustand immer seedrandom mitt easystarjs framer-motion
   npm install -D @types/seedrandom @types/easystarjs
   npm install -D tailwindcss @tailwindcss/vite
   npx tailwindcss init
   ```

3. **Create structure**:
   ```bash
   mkdir -p src/phaser/scenes src/phaser/entities src/phaser/systems
   mkdir -p src/ui src/state src/sim src/data
   ```

4. **First files**:
   - `src/phaser/PhaserGame.tsx` (React wrapper)
   - `src/phaser/scenes/BootScene.ts` (empty scene)
   - `src/App.tsx` (canvas + overlay)
   - `vite.config.ts` (Phaser config)

5. **Test**:
   ```bash
   npm run dev
   # → http://localhost:5173 shows Phaser canvas
   ```

---

## Success Metrics (MVP Complete)

**Technical**:
- 60 FPS on Chrome
- <10s initial load
- No TypeScript errors
- Works offline (no backend)

**Gameplay**:
- ✅ Feature 1: Can design kitchen (5 stations)
- ✅ Feature 2: 3 recipes loaded
- ✅ Feature 3: Chef cooks burger automatically
- ✅ Feature 4: Can design dining room (5 tables)
- ✅ Feature 5: Cards system works (seat, order, serve, pay, clean)
- ✅ Feature 6: Complete service (3 customers, 2h game time)
- ✅ Feature 7: See reviews + metrics, can retry

**Code Quality**:
- TypeScript strict mode
- <500 lines per file
- All features unit tested (Vitest)
- No console errors

---

**Last Updated**: November 11, 2025
**Status**: Phase 0 pending, ready to start setup
