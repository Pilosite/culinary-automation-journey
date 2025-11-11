# Culinary Automation - TRAILER ROADMAP

**Version:** 1.0
**Last Updated:** 2025-11-10
**Objective:** Create an interactive web-based demo/trailer showcasing all gameplay loops

---

## Vision

Create a sexy, interactive HTML/React demo that:
- Shows all gameplay loops in action (not just describes them)
- Works as a pitch tool for investors/publishers
- Validates UX with testers before full MVP
- Uses mock data but implements real interactions
- Can be deployed instantly (no Godot export needed)

**Tech Stack:**
- Frontend: React + TypeScript + Tailwind CSS
- Animation: Framer Motion for smooth transitions
- Backend: Python FastAPI (if needed for AI mock)
- Deployment: Vercel/Netlify (static hosting)

---

## Development Phases

### Phase 0: Project Setup
**Duration:** 1 session
**Status:** 🔴 Not Started

#### Tasks
- [ ] Initialize React + Vite project
  - [ ] TypeScript configuration
  - [ ] Tailwind CSS setup
  - [ ] Framer Motion installation
- [ ] Create project structure
  ```
  trailer/
  ├── src/
  │   ├── components/     # Reusable UI components
  │   ├── scenes/         # Each gameplay loop as a scene
  │   ├── data/           # Mock data (recipes, customers, reviews)
  │   ├── hooks/          # React hooks for game logic
  │   ├── utils/          # Helper functions
  │   └── types/          # TypeScript types
  ├── public/
  │   └── assets/         # Icons, images, sounds
  └── README.md
  ```
- [ ] Design system foundation
  - [ ] Color palette (restaurant theme: warm oranges, chef whites, kitchen steel)
  - [ ] Typography (modern sans-serif)
  - [ ] Component library (Button, Card, Modal, Timeline)
- [ ] Navigation structure
  - [ ] Landing page (hero + overview)
  - [ ] Interactive demo (5 scenes)
  - [ ] CTA (waitlist/feedback form)

#### Deliverables
- Runnable React app with routing
- Basic design system
- Project architecture ready

---

### Phase 1: Landing Page & Hero
**Duration:** 1 session
**Status:** 🔴 Not Started

#### Tasks
- [ ] Hero section
  - [ ] Animated title: "Culinary Automation"
  - [ ] Tagline: "Design → Automate → Serve → Iterate"
  - [ ] CTA button: "See It In Action"
  - [ ] Background: Subtle kitchen animation (moving ingredients, steam)
- [ ] Overview section
  - [ ] "What is Culinary Automation?" explainer
  - [ ] 4 pillars with icons:
    1. 🏗️ Kitchen Design
    2. ⚙️ Automation Engineering
    3. 🃏 Real-time Service
    4. 🤖 AI-Driven Reviews
  - [ ] Each pillar clickable → jumps to demo scene
- [ ] Pitch section
  - [ ] "Why This Game Matters"
  - [ ] Unique selling points (Factorio + Overcooked + AI)
  - [ ] Visual comparison diagram
- [ ] Footer
  - [ ] "Built by [Team Name]"
  - [ ] Links (GitHub, Twitter, Email)
  - [ ] Waitlist signup form

#### Deliverables
- Polished landing page
- Clear value proposition
- Strong visual identity

---

### Phase 2: Scene 1 - Configuration Phase (Kitchen Design)
**Duration:** 2 sessions
**Status:** 🔴 Not Started

#### Tasks
- [ ] Interactive grid system
  - [ ] 20×15 visual grid (scaled for web)
  - [ ] Drag-and-drop equipment placement
  - [ ] Visual feedback (green/red on hover)
  - [ ] Collision detection
- [ ] Equipment library sidebar
  - [ ] Station cards (Storage, Prep, Grill, Plating)
  - [ ] Each shows: name, icon, capacity, supported actions
  - [ ] Drag from sidebar → place on grid
- [ ] Placed equipment
  - [ ] Visual representation (icons or simple sprites)
  - [ ] Click to view stats
  - [ ] Click to remove
- [ ] Recipe preview panel
  - [ ] Show selected recipe: "Classic Burger"
  - [ ] Display steps: Retrieve → Chop → Grill → Plate
  - [ ] Highlight required stations
  - [ ] Workflow visualization (arrows between stations)
- [ ] Simulation Mode button
  - [ ] "Test This Layout" CTA
  - [ ] Transitions to Scene 2

#### Mock Data
```typescript
const stations = [
  { id: 'storage', name: 'Storage', capacity: 1, actions: ['retrieve'] },
  { id: 'prep', name: 'Prep Table', capacity: 2, actions: ['chop'] },
  { id: 'grill', name: 'Grill', capacity: 2, actions: ['grill'] },
  { id: 'plating', name: 'Plating', capacity: 1, actions: ['plate'] }
];

const recipe = {
  name: 'Classic Burger',
  steps: [
    { station: 'storage', action: 'retrieve', duration: 2 },
    { station: 'prep', action: 'chop', duration: 5 },
    { station: 'grill', action: 'grill', duration: 10 },
    { station: 'plating', action: 'plate', duration: 3 }
  ]
};
```

#### Deliverables
- Fully interactive kitchen layout editor
- Recipe visualization
- Smooth animations and feedback

---

### Phase 3: Scene 2 - Simulation Mode (Automation Preview)
**Duration:** 2 sessions
**Status:** 🔴 Not Started

#### Tasks
- [ ] Timeline visualization
  - [ ] Horizontal timeline (0-30 seconds)
  - [ ] Play/Pause/Speed controls (1×, 2×, 5×, 10×)
  - [ ] Current time indicator
- [ ] Task execution animation
  - [ ] Show tasks moving through stations
  - [ ] Color-coded by recipe step
  - [ ] Progress bars on each task
  - [ ] Completion effects (particle burst)
- [ ] Flow overlay (toggle-able)
  - [ ] Show task queue at each station
  - [ ] Bottleneck indicators (red glow if queue > capacity)
  - [ ] Throughput numbers
- [ ] Metrics panel
  - [ ] Total time: 22.0s
  - [ ] Bottleneck: Grill (10s wait)
  - [ ] Suggestion: "Add 2nd Grill to reduce wait time"
- [ ] Results summary
  - [ ] "Simulation Complete!"
  - [ ] Quality score: 0.90
  - [ ] Efficiency rating: B+
  - [ ] CTA: "Try Real Service" → Scene 3

#### Mock Behavior
- Pre-scripted animation sequence
- Tasks appear at intervals
- Some stations show queuing
- One bottleneck highlighted

#### Deliverables
- Animated simulation playback
- Visual feedback on bottlenecks
- Convincing "automation in action"

---

### Phase 4: Scene 3 - Service Phase (Card System + Dining Room)
**Duration:** 3 sessions
**Status:** 🔴 Not Started

#### Tasks
- [ ] Split view layout
  - [ ] Left 60%: Kitchen automation (from Scene 2, now live)
  - [ ] Right 40%: Dining room + Card hand
- [ ] Dining room visualization
  - [ ] 4 tables with simple icons
  - [ ] Customer sprites (simple avatars)
  - [ ] Status indicators (waiting, eating, needs attention)
  - [ ] Patience bars (depleting over time)
- [ ] Card hand UI (bottom of screen)
  - [ ] 5 cards visible at once
  - [ ] Card design: Google Material-style with rounded corners
  - [ ] Each card shows:
    - Icon
    - Title (e.g., "Seat Customer [Table 1]")
    - Cost (if any)
    - Effect description
  - [ ] Hover: Card lifts up, shows details
  - [ ] Click: Card plays with animation
- [ ] Contextual card generation
  - [ ] Cards appear based on state:
    - Customer waiting → "Seat Customer [Table X]"
    - Seated → "Take Order [Table X]"
    - Order ready → "Serve [Dish] [Table X]"
    - Eating done → "Clear Table [Table X]"
  - [ ] Cards vanish when no longer valid
- [ ] Game loop simulation
  - [ ] Customers enter every 15 seconds
  - [ ] Orders trigger kitchen automation
  - [ ] Dishes complete → card appears
  - [ ] Serve → customer eats → leaves
  - [ ] Loop for 2 minutes
- [ ] Pause system
  - [ ] Spacebar or button to pause
  - [ ] Everything freezes (kitchen + dining)
  - [ ] Resume smoothly
- [ ] Real-time stats overlay
  - [ ] Current reputation: 3.8 → 4.2
  - [ ] Total revenue: $156
  - [ ] Customers served: 7/8
  - [ ] Cards played: 23

#### Mock Data
```typescript
const customers = [
  { id: 1, name: 'Alice', desiredRecipe: 'burger', patience: 60, satisfaction: 4.5 },
  { id: 2, name: 'Bob', desiredRecipe: 'burger', patience: 45, satisfaction: 4.0 }
];

const cards = [
  { id: 'seat_1', type: 'seat', target: 'table_1', cost: 0 },
  { id: 'order_1', type: 'take_order', target: 'table_1', cost: 0 },
  { id: 'serve_1', type: 'serve', target: 'table_1', cost: 0 },
  { id: 'rush', type: 'rush_order', priority: true, cost: 1 }
];
```

#### Deliverables
- Functional card-based service gameplay
- Split view showing kitchen + dining
- Pause/resume mechanics
- Convincing real-time loop

---

### Phase 5: Scene 4 - Review Phase (AI Feedback)
**Duration:** 2 sessions
**Status:** 🔴 Not Started

#### Tasks
- [ ] Session summary screen
  - [ ] "Service Complete!" header
  - [ ] Final stats:
    - Duration: 5m 23s
    - Customers served: 8
    - Revenue: $156
    - Reputation: 4.2 ⭐
  - [ ] Animated stat counting (numbers increment)
- [ ] AI Review generation
  - [ ] "Generating Review..." loading state
  - [ ] Simulate API call (2 second delay)
  - [ ] Mock Gemini response with pre-written feedback
- [ ] Review display (Google Reviews style)
  - [ ] Star rating (4.5 stars)
  - [ ] Generated feedback text:
    ```
    "Your kitchen automation was efficient, but the grill became a
    bottleneck during peak hours. Consider adding a second grill or
    optimizing ingredient prep timing. Customer satisfaction remained
    high thanks to quick card-based service responses."
    ```
  - [ ] Actionable suggestions (bulleted list):
    - "Add 2nd Grill Station"
    - "Optimize prep timing"
    - "Great job with card reactions!"
- [ ] Iteration tools preview
  - [ ] "What Would You Change?" section
  - [ ] Buttons:
    - "Redesign Kitchen" → Scene 1
    - "View Heatmap" → Show task density overlay
    - "Watch Replay" → Scene 2 with recorded data
- [ ] Progression tease
  - [ ] "Unlock Next Restaurant: Beach Café"
  - [ ] Show locked restaurant card
  - [ ] Requirement: "Reach 4.5 stars in City Bistro"

#### Mock Reviews
```typescript
const mockReviews = [
  {
    stars: 4.5,
    feedback: "Excellent automation flow! Minor bottleneck at grill.",
    suggestions: ["Add 2nd grill", "Reduce prep time by 10%"],
    satisfactionDelta: 0.3
  }
];
```

#### Deliverables
- Polished review screen
- AI feedback simulation
- Iteration loop hooks

---

### Phase 6: Scene 5 - Progression & Meta Loop
**Duration:** 2 sessions
**Status:** 🔴 Not Started

#### Tasks
- [ ] Restaurant selection screen
  - [ ] 3 restaurants shown as cards:
    1. City Bistro (unlocked, 4.2 stars)
    2. Beach Café (locked, "Reach 4.5 stars")
    3. Mountain Lodge (locked, "Complete 10 services")
  - [ ] Each card shows:
    - Restaurant name + theme
    - Current reputation
    - Unlock requirements
    - Preview image/icon
- [ ] Progression system visualization
  - [ ] Experience bar (Level 3 → Level 4)
  - [ ] Unlocked features timeline:
    - Level 1: Basic stations
    - Level 2: Advanced recipes
    - Level 3: Rush card
    - Level 4: Automation upgrades (preview)
  - [ ] Currency display: $1,250 (earned from services)
- [ ] Equipment upgrade shop (mock)
  - [ ] Show 3 upgrades:
    - Faster Grill (reduces cook time 20%, $500)
    - Prep Table XL (capacity +1, $300)
    - Auto-Plating Module ($800, reduces manual card plays)
  - [ ] Click shows "Coming in full game!"
- [ ] Recipe book
  - [ ] Grid of recipe cards
  - [ ] 5 unlocked (burger, fries, salad, pasta, steak)
  - [ ] 10 locked (grayed out)
  - [ ] Click unlocked recipe → shows stats
- [ ] Meta-game loop diagram
  - [ ] Animated cycle:
    1. Design Kitchen
    2. Run Service
    3. Get AI Review
    4. Earn $$ + XP
    5. Unlock Upgrades
    6. Iterate & Improve
  - [ ] Each step clickable → jumps to relevant scene

#### Deliverables
- Clear progression systems
- Sense of long-term goals
- Replayability hooks

---

### Phase 7: Polish & Transitions
**Duration:** 2 sessions
**Status:** 🔴 Not Started

#### Tasks
- [ ] Scene transitions
  - [ ] Smooth fade between scenes
  - [ ] "Chapter" titles (e.g., "Chapter 1: Design")
  - [ ] Progress dots (5 dots, current highlighted)
- [ ] Navigation
  - [ ] Top bar with scene selector
  - [ ] "Back" and "Next" buttons
  - [ ] "Skip to Scene" dropdown
- [ ] Sound design (optional, low priority)
  - [ ] Background music (lo-fi cafe beats)
  - [ ] UI sounds (card play, button click)
  - [ ] Kitchen ambience (sizzling, chopping)
- [ ] Responsive design
  - [ ] Desktop (1920×1080 optimal)
  - [ ] Tablet (iPad landscape)
  - [ ] Mobile (degrade to slideshow?)
- [ ] Loading states
  - [ ] Skeleton loaders for scenes
  - [ ] "Loading kitchen..." with chef icon
- [ ] Easter eggs
  - [ ] Secret recipe (click hidden ingredient)
  - [ ] Developer commentary (toggle mode)

#### Deliverables
- Cohesive multi-scene experience
- Professional polish
- No jarring transitions

---

### Phase 8: Backend (Optional - If Needed)
**Duration:** 1 session
**Status:** 🔴 Not Started

#### Tasks
- [ ] Python FastAPI setup (only if needed for AI)
  - [ ] `/api/generate-review` endpoint
  - [ ] Mock Gemini API call
  - [ ] Return structured JSON
- [ ] Waitlist backend
  - [ ] `/api/signup` endpoint
  - [ ] Store emails in JSON file or database
  - [ ] Send confirmation email
- [ ] Analytics
  - [ ] Track scene views (which scenes get most attention)
  - [ ] Track time spent per scene
  - [ ] A/B test different taglines

**Alternative:** Keep fully static with pre-generated mock data (no backend needed)

#### Deliverables
- Optional backend for dynamic features
- Analytics for tester feedback

---

### Phase 9: Deployment & Testing
**Duration:** 1 session
**Status:** 🔴 Not Started

#### Tasks
- [ ] Build optimization
  - [ ] Code splitting (lazy load scenes)
  - [ ] Image optimization (WebP format)
  - [ ] Bundle size < 2MB
- [ ] Deploy to hosting
  - [ ] Vercel deployment (recommended)
  - [ ] Custom domain: demo.culinaryautomation.com
  - [ ] HTTPS enabled
- [ ] Browser testing
  - [ ] Chrome, Firefox, Safari
  - [ ] Desktop + mobile
  - [ ] Fix any rendering issues
- [ ] Performance audit
  - [ ] Lighthouse score > 90
  - [ ] Load time < 3 seconds
  - [ ] Smooth 60 FPS animations
- [ ] Feedback collection
  - [ ] Embedded feedback form (Tally or Typeform)
  - [ ] "Was this helpful?" buttons per scene
  - [ ] Email capture for waitlist

#### Deliverables
- Live demo URL
- Optimized performance
- Feedback mechanism in place

---

### Phase 10: Marketing & Outreach
**Duration:** Ongoing
**Status:** 🔴 Not Started

#### Tasks
- [ ] Create demo video
  - [ ] Screen recording of full playthrough
  - [ ] Voiceover explaining each loop
  - [ ] Upload to YouTube
- [ ] Social media posts
  - [ ] Twitter thread showcasing each scene
  - [ ] Reddit posts (r/gamedev, r/WebGames, r/factorio)
  - [ ] GIFs of coolest interactions
- [ ] Press kit
  - [ ] High-res screenshots
  - [ ] Fact sheet (genre, USP, status)
  - [ ] Contact info
- [ ] Playtesting sessions
  - [ ] Share link with 20 testers
  - [ ] Collect structured feedback
  - [ ] Iterate based on results

#### Deliverables
- Public demo + video
- 100+ tester signups
- Validated core loops

---

## Tech Stack Details

### Frontend
```json
{
  "framework": "React 18 + Vite",
  "language": "TypeScript",
  "styling": "Tailwind CSS",
  "animation": "Framer Motion",
  "state": "Zustand (lightweight Redux alternative)",
  "routing": "React Router",
  "deployment": "Vercel"
}
```

### Optional Backend
```json
{
  "framework": "Python FastAPI",
  "ai": "Mock Gemini API (or real API for live reviews)",
  "database": "SQLite or JSON file (for waitlist)",
  "hosting": "Render or Railway"
}
```

---

## Success Metrics

### Primary Goals
- [ ] 100 unique visitors view the demo
- [ ] 50+ emails collected for waitlist
- [ ] Average time on site > 5 minutes
- [ ] 80%+ complete at least 3 scenes

### Validation Metrics
- [ ] "Would you play this game?" → 70%+ yes
- [ ] "Which loop is most exciting?" → Identify top 2
- [ ] "What's confusing?" → Fix top 3 pain points

---

## Timeline Estimate

**Total Duration:** 3-4 weeks (part-time)

| Phase | Duration | Dependencies |
|-------|----------|--------------|
| 0. Setup | 1 session | None |
| 1. Landing | 1 session | Phase 0 |
| 2. Scene 1 (Design) | 2 sessions | Phase 0 |
| 3. Scene 2 (Simulation) | 2 sessions | Phase 2 |
| 4. Scene 3 (Service) | 3 sessions | Phase 2, 3 |
| 5. Scene 4 (Review) | 2 sessions | Phase 4 |
| 6. Scene 5 (Progression) | 2 sessions | None (standalone) |
| 7. Polish | 2 sessions | All phases |
| 8. Backend (optional) | 1 session | Phase 7 |
| 9. Deployment | 1 session | Phase 7/8 |
| 10. Marketing | Ongoing | Phase 9 |

**Fast Track:** 2 weeks with full-time work
**Relaxed:** 4 weeks with 10-15 hours/week

---

## Why This Approach?

### ✅ Advantages
- **Fast iteration**: Web changes deploy instantly (vs. Godot exports)
- **Easy sharing**: Just send a URL (no download)
- **Better for feedback**: Analytics + embedded forms
- **Reusable assets**: Design system translates to final game UI
- **Pitch-ready**: Can show investors/publishers immediately
- **Validates UX**: Test interactions before full implementation

### ⚠️ Tradeoffs
- Not the "real" game engine (Godot work still needed)
- May need to redo some work when implementing in Godot
- Won't test Godot-specific performance issues

### 💡 Mitigation
- Keep React components modular (easier to port logic)
- Use same data schemas as Godot (JSON formats match)
- Focus on UX/gameplay validation, not graphics fidelity
- Plan Godot implementation to mirror React component structure

---

## Next Steps

1. **Choose frontend framework** (React recommended, but open to Svelte/Vue)
2. **Create wireframes** (optional: Figma mockups)
3. **Start Phase 0** (project setup)
4. **Build Scene 2 first?** (Most impressive for demos)

Ready to start? 🚀
