# Culinary Automation - Development Roadmap

**Version:** 1.0
**Last Updated:** 2025-11-10
**Status:** Planning Phase

---

## Development Phases

### ✅ Phase 0: Documentation & Planning
- [x] Complete GDD v3.2.1
- [x] Create Developer Companion v1.1
- [x] Create Dev Quickstart Sheet
- [x] Create CLAUDE.md for AI assistance
- [x] Create development roadmap

---

### Phase 1: Godot Project Setup & Foundation
**Status:** 🟢 Nearly Complete (90% complete)
**Estimated Duration:** 1 week

#### Tasks
- [x] Set up Godot 4.3.1 project structure
  - [x] Create folder structure (assets/, scenes/, scripts/, data/, tests/)
  - [x] Configure project settings (resolution, target platforms)
  - [x] Set up version control (.gitignore, .gitattributes)
- [x] Configure autoload singletons
  - [x] GameManager (game state, seeding, run control)
  - [x] TaskQueueManager (task scheduling engine)
  - [x] AIReviewManager (AI integration with debug mode)
  - [x] AnalyticsManager (metrics logging)
  - [x] UIManager (overlay management)
- [x] Implement grid system foundation
  - [x] Grid data structure (20×15 cells, 64px per cell)
  - [x] Grid rendering and visual feedback
  - [x] Placement validation logic
  - [x] Neighbor detection and collision checking
  - [x] Placement preview (green/red visual feedback)
  - [x] Entity placement/removal functions
- [x] Implement camera controls
  - [x] Pan (WASD + arrows, 400px/s)
  - [x] Edge-scroll (300px/s, 20px margin)
  - [x] Zoom (mouse wheel, 80%-150%)
  - [x] Smooth zoom interpolation
  - [x] Optional boundary constraints
- [ ] Basic pathfinding (A* algorithm) - **OPTIONAL/DEFERRED**
  - [ ] Grid-based pathfinding (can defer to Phase 2)
  - [ ] Collision detection
  - [ ] Path visualization (debug mode)

#### Deliverables
- ✅ Runnable Godot project with main menu
- ✅ All 5 autoload singletons functional
- ✅ Functional grid placement system (20×15, 64px cells)
- ✅ Working camera controls (pan, zoom, edge-scroll)
- ⏸️ Basic pathfinding demo (deferred - not critical for Phase 2)

---

### Phase 2: Kitchen Automation System
**Status:** ✅ Complete (100%)
**Estimated Duration:** 2 weeks

#### Tasks
- [x] Implement BaseStation FSM
  - [x] State machine (IDLE, WORKING, BLOCKED, ERROR, MAINTENANCE)
  - [x] State transitions and signals
  - [x] Capacity management
- [x] Create station types
  - [x] GrillStation (4 slots: grill, sear)
  - [x] PrepTableStation (2 slots: chop, mix, assemble)
  - [x] PlatingStation (3 slots: plate, garnish, finalize)
  - [x] Storage (1 slot: retrieve, store + inventory system)
- [x] Implement Task system
  - [x] Task class structure
  - [x] Task queue with priority sorting
  - [x] Task execution and progress tracking
- [x] Implement Recipe system
  - [x] Recipe data loader (JSON)
  - [x] Recipe parser (steps → tasks)
  - [x] Recipe execution flow
  - [x] RecipeManager for centralized handling
- [x] Create Chef AI
  - [x] A* pathfinding algorithm
  - [x] Chef pathfinding to stations
  - [x] Task assignment logic
  - [x] Visual movement (150px/s)
  - [x] State machine (IDLE, MOVING, WORKING)
  - [x] Path smoothing and optimization
- [x] Implement quality scoring
  - [x] Timing score calculation
  - [x] Temperature score calculation
  - [x] Freshness tracking
  - [x] Quality tiers (excellent/good/acceptable/poor)
- [x] Create one working recipe (burger)
  - [x] Burger recipe JSON (4 steps)
  - [x] All required stations functional
  - [x] Sequential execution test (automated)
  - [x] End-to-end with Chef AI

#### Deliverables
- ✅ Functional station FSM with 4 concrete stations
- ✅ Task system with priority and progress tracking
- ✅ Recipe system with JSON loading
- ✅ Burger recipe executing through all stations
- ✅ Quality scoring system operational
- ✅ Chef AI with A* pathfinding
- ✅ End-to-end automation with visual AI movement

---

### Phase 3: Simulation Mode
**Status:** ✅ Complete (100%)
**Estimated Duration:** 1 week

#### Tasks
- [x] Implement simulation controls
  - [x] Play/Pause/Step controls (P key, period key)
  - [x] Speed multiplier (1×, 2×, 5×, 10×) with + and - keys
  - [x] Loop mode for stress testing (L key)
  - [x] State machine (STOPPED, PLAYING, PAUSED, STEPPING)
  - [x] Real-time UI status display
- [x] Create flow overlay system
  - [x] F1: Heat overlay
  - [x] F2: Task flow visualization
  - [x] F3: Ingredients tracking
  - [x] F4: Quality overlay
  - [x] F5: Station states overlay
  - [x] F6: Hide all overlays
  - [x] FlowOverlaySystem with mode switching
- [x] Implement simulation analytics
  - [x] Per-task logging (start time, duration, completion status)
  - [x] Per-recipe aggregate metrics
  - [x] Per-run session data
  - [x] SimulationSession JSON export (S key)
  - [x] Event log system
  - [x] Task metrics tracking (min/max/avg durations)
- [x] Create metrics display
  - [x] Real-time metrics panel UI
  - [x] Simulation time vs real time tracking
  - [x] Tasks completed/failed counters
  - [x] Current task display
  - [x] Duration statistics (min/max/avg)
  - [x] Progress bar with completion percentage

#### Deliverables
- ✅ Functional simulation mode with complete control scheme
- ✅ Flow overlay system with 6 modes (F1-F6 toggles)
- ✅ Analytics export system with JSON output
- ✅ Real-time metrics dashboard with visual progress tracking
- ✅ End-to-end burger recipe automation (4 tasks: retrieve, chop, grill, plate)

---

### Phase 4: Card System & Dining Room
**Status:** ✅ Complete (100%)
**Estimated Duration:** 2 weeks

#### Tasks
- [x] Implement dining room layout
  - [x] Table placement system
  - [x] Table states (Available, Occupied, Dirty, Cleaning)
  - [x] Table capacity management
  - [ ] Ambiance score calculation (deferred to polish phase)
- [x] Create Customer system
  - [x] Customer spawning
  - [x] Customer FSM (Waiting → Seated → Ordering → Waiting_Food → Eating → Leaving)
  - [x] Patience system with drain over time
  - [x] Satisfaction calculation
  - [ ] Customer profiles (deferred to polish phase)
  - [ ] Order selection logic (deferred - single recipe for now)
- [x] Implement Card system
  - [x] Card data structure and JSON loader
  - [x] Contextual card generation rules
  - [x] Card hand UI (visual display)
  - [x] Card click/hover interactions
  - [x] Cooldown system
  - [x] CardManager with template loading
  - [x] CardUI component with visual states
- [x] Implement ActionExecutor
  - [x] Card-to-action translation
  - [x] Integration with DiningRoomManager
  - [x] Success/failure feedback signals
- [x] Implement dining room actions (fully functional)
  - [x] Seat Customer
  - [x] Take Order
  - [x] Serve Dish
  - [x] Check On Customer (patience boost)
  - [x] Process Payment
  - [x] Clean Table
- [x] Create special cards
  - [x] Check On Customer (patience boost)
  - [x] Rush Order (priority boost)
  - [x] Handle Complaint (satisfaction recovery)
  - [ ] Recommend Menu Item (deferred)
  - [ ] Comp Meal (deferred)
- [x] Create automated test
  - [x] Full workflow test (spawn → seat → order → serve → leave → clean)
  - [x] All tests passing

#### Deliverables
- ✅ Table system with FSM (Available, Occupied, Dirty, Cleaning)
- ✅ Customer system with patience and satisfaction
- ✅ DiningRoomManager coordinating tables and customers
- ✅ Complete card system with UI (8 card types)
- ✅ Contextual card generation from game state (4 condition types)
- ✅ ActionExecutor for card-to-action execution
- ✅ Automated test scene verifying full workflow
- ⏸️ Server AI (deferred - cards functional without visual AI)

---

### Phase 5: Kitchen ↔ Dining Integration
**Status:** ✅ **COMPLETE** (100%)
**Estimated Duration:** 1 week
**Actual Duration:** 1 session

#### Tasks
- [x] Integrate order flow
  - [x] Customer order → Kitchen task generation (OrderManager created)
  - [x] Dish completion → Table status update (tasks tracked and order marked ready)
  - [x] Order ready → "Serve" card generation (contextual card system)
  - [x] Serve action → Customer eating state (ActionExecutor integrated)
- [x] Core integration systems
  - [x] OrderManager bridges dining room and kitchen
  - [x] RecipeManager creates tasks from recipe steps
  - [x] TaskQueueManager executes tasks automatically
  - [x] Task completion triggers order ready state
- [x] End-to-end integration test
  - [x] Full workflow: customer → order → kitchen tasks → serve → eating
  - [x] All systems working together
- ⏸️ Implement shared timeline (deferred - basic flow works)
  - ⏸️ Unified pause system
  - ⏸️ Auto-pause triggers
  - ⏸️ Time flow synchronization
- ⏸️ Create event recording system (deferred - basic integration complete)
  - ⏸️ ReplayManager implementation
  - ⏸️ Event types (OrderCreated, TaskStarted, etc.)
  - ⏸️ JSONL recording format
  - ⏸️ Deterministic seed integration
- ⏸️ Implement satisfaction calculation (deferred - basic eating state works)
  - ⏸️ Quality score weight
  - ⏸️ Timeliness weight
  - ⏸️ Accuracy weight
  - ⏸️ Tips calculation

#### Deliverables
- ✅ Complete order-to-serve flow working (OrderManager → RecipeManager → TaskQueueManager → DiningRoomManager)
- ✅ Kitchen automation creates tasks from recipes
- ✅ Dining room orders trigger kitchen execution
- ✅ Integration test verifying full workflow
- ⏸️ Event recording for replay (deferred)
- ⏸️ Advanced satisfaction scoring (deferred)

---

### Phase 6: AI Review System
**Status:** ✅ **COMPLETE** (100%)
**Estimated Duration:** 1 week
**Actual Duration:** 1 session

#### Tasks
- [x] Implement AIReviewManager
  - [x] HTTP request handling (Gemini API integration)
  - [x] Batch payload generation (_build_review_prompt)
  - [x] JSON parsing and validation (_extract_gemini_text)
- [x] Create error handling
  - [x] Timeout fallback (MAX_RETRIES with fallback)
  - [x] Invalid JSON retry (retry with truncated data)
  - [x] Network failure handling (numeric fallback)
  - [x] Rate limit handling (retry logic)
- [x] Implement fallback system
  - [x] Numeric satisfaction calculation (satisfaction_adjustment: 0.0)
  - [x] Generic feedback templates ("AI review unavailable")
  - [x] Graceful degradation (fallback: true flag)
- [x] API configuration system
  - [x] Config file loading (_load_api_key)
  - [x] Example config template (gemini_config.json.example)
  - [x] Secure .gitignore entry
- [x] Add debug mode
  - [x] Mock response generation (_use_mock_response)
  - [x] Payload logging (JSON.stringify with debug mode)
  - [x] API-less testing (test passes without API key)
- [x] Create test scene
  - [x] ai_review_test.gd with mock session data
  - [x] Signal-based testing
  - [x] Full schema validation
- ⏸️ Create review display UI (deferred - API integration complete)
  - ⏸️ Google Reviews-style cards
  - ⏸️ Star rating display
  - ⏸️ Distribution bar chart
  - ⏸️ Filter by rating
  - ⏸️ Actionable insights extraction

#### Deliverables
- ✅ Functional AI review system with Gemini API
- ✅ Complete error handling with retry and fallback
- ✅ API configuration system (user://gemini_config.json)
- ✅ Debug mode for development and testing
- ✅ Test scene verifying full workflow
- ⏸️ Review display UI (deferred)

---

### Phase 7: Tutorial System
**Status:** 🔴 Not Started
**Estimated Duration:** 1 week

#### Tasks
- [ ] Phase 1: Introduction
  - [ ] Welcome screen
  - [ ] Concept explanation
  - [ ] Visual demo
- [ ] Phase 2: Configuration Basics
  - [ ] Guided equipment placement
  - [ ] Grid system tutorial
  - [ ] Visual feedback tutorial
- [ ] Phase 3: Simulation Mode
  - [ ] Simulation controls tutorial
  - [ ] Flow overlay introduction
  - [ ] Bottleneck identification
- [ ] Phase 4: First Service
  - [ ] 3 pre-scripted customers
  - [ ] Card system introduction
  - [ ] Pause/unpause tutorial
  - [ ] Action queueing tutorial
- [ ] Phase 5: Review & Iteration
  - [ ] Review display tutorial
  - [ ] Heatmap analysis
  - [ ] Replay timeline tutorial
  - [ ] One-click redesign tutorial
- [ ] Tutorial controls
  - [ ] Skip option
  - [ ] Replay from help menu
  - [ ] Progress tracking

#### Deliverables
- Complete 5-phase tutorial
- Interactive step-by-step guidance
- Skippable and replayable
- Progress persistence

---

### Phase 8: Review & Iteration Tools
**Status:** 🔴 Not Started
**Estimated Duration:** 1 week

#### Tasks
- [ ] Implement heatmap visualization
  - [ ] Staff movement tracking
  - [ ] Time-spent heatmap rendering
  - [ ] Idle zone highlighting
- [ ] Create replay viewer
  - [ ] Timeline scrubber UI
  - [ ] Event playback system
  - [ ] Speed controls (pause, play, fast-forward)
  - [ ] Event annotations
- [ ] Implement iteration UX
  - [ ] One-click redesign (load layout into configuration)
  - [ ] Quick retry (same layout, new run)
  - [ ] Layout comparison tool
  - [ ] Blueprint save/load system
- [ ] Create analytics dashboard
  - [ ] Service metrics summary
  - [ ] Performance graphs
  - [ ] Comparison with previous runs
  - [ ] Improvement suggestions

#### Deliverables
- Functional heatmap system
- Complete replay viewer
- Iteration tools operational
- Analytics dashboard

---

### Phase 9: Polish & Balance
**Status:** 🔴 Not Started
**Estimated Duration:** 2 weeks

#### Tasks
- [ ] Asset creation/integration
  - [ ] Character sprites (chef, server, customers)
  - [ ] Equipment sprites (stations)
  - [ ] UI elements and icons
  - [ ] Dining room assets (tables, decor)
- [ ] Audio implementation
  - [ ] Background music (3 mood states)
  - [ ] Sound effects (cooking, serving, customer reactions)
  - [ ] Audio manager integration
- [ ] Accessibility features
  - [ ] Colorblind-safe palettes
  - [ ] High-contrast mode
  - [ ] Text scaling
  - [ ] Keyboard/gamepad support
  - [ ] Dyslexia-friendly font option
- [ ] Performance optimization
  - [ ] Object pooling implementation
  - [ ] Texture compression
  - [ ] Draw call reduction
  - [ ] Memory profiling and optimization
- [ ] Balance tuning
  - [ ] Recipe timings adjustment
  - [ ] Customer patience tuning
  - [ ] Satisfaction thresholds
  - [ ] Reputation progression curve
  - [ ] Card cooldowns and costs
- [ ] Localization setup
  - [ ] Text externalization
  - [ ] Translation file structure
  - [ ] French translation (primary)

#### Deliverables
- Complete visual and audio assets
- Accessibility features implemented
- 60 FPS target achieved
- Balanced gameplay

---

### Phase 10: MVP Launch
**Status:** 🔴 Not Started
**Estimated Duration:** 1 week

#### Tasks
- [ ] Testing & QA
  - [ ] Full test suite passing
  - [ ] Performance validation
  - [ ] Cross-browser testing (web)
  - [ ] Deterministic replay validation
  - [ ] Alpha testing (internal, 5-10 players)
- [ ] Build & export
  - [ ] Web (HTML5) build optimization
  - [ ] Windows executable
  - [ ] macOS build
  - [ ] Asset compression
  - [ ] Build size optimization
- [ ] Documentation finalization
  - [ ] Update all docs to match final implementation
  - [ ] Create player-facing guide
  - [ ] API documentation (if needed)
- [ ] Deployment
  - [ ] itch.io setup
  - [ ] Landing page
  - [ ] Beta testing (external, 20+ players)
  - [ ] Collect feedback
  - [ ] Bug fixes
- [ ] Analytics setup
  - [ ] Telemetry integration
  - [ ] Success metrics tracking
  - [ ] Feedback collection system

#### Deliverables
- Web-playable MVP on itch.io
- All platforms exported
- Complete documentation
- Beta feedback collected

---

## Success Metrics

### Technical Metrics
- ✅ 60 FPS (or 30 FPS fallback)
- ✅ <500 MB memory usage
- ✅ <10 second web load time
- ✅ All automated tests passing
- ✅ No memory leaks (24-hour stress test)

### Gameplay Metrics (Post-Launch)
- 60% players complete ≥3 services
- Average session: 20-30 minutes
- 50% players reach 4.0★ within 10 services
- 70% players use simulation mode
- 80% players find AI reviews "realistic"

---

## Risk Management

### High Priority Risks
1. **AI API Integration** - Potential delays with external API
   - Mitigation: Debug mode + robust fallback system
2. **Performance (Web)** - Browser limitations
   - Mitigation: Early profiling, object pooling, texture compression
3. **Complexity Creep** - Scope expansion beyond MVP
   - Mitigation: Strict MVP definition, deferred features list

### Medium Priority Risks
1. **Pathfinding Performance** - A* with many entities
   - Mitigation: Grid caching, limited concurrent tasks
2. **Balance Issues** - Recipe timings, customer patience
   - Mitigation: Extensive playtesting, tunable parameters
3. **Tutorial Clarity** - Players don't understand systems
   - Mitigation: User testing, iterative tutorial improvements

---

## Deferred Features (Post-MVP)

- Multiplayer/co-op
- Additional restaurant tiers (Fine Dining, Food Truck)
- Advanced recipes (50+ dishes)
- Staff management system
- Equipment upgrades and tech tree
- Story/campaign mode
- Steam Workshop integration
- Mobile ports

---

## Notes

- This roadmap is a living document - update as priorities shift
- Each phase should have working deliverables (no half-finished systems)
- Test continuously, not just at the end
- Keep all documentation in sync with implementation
- Use deterministic seeding for all testing

---

**Last Updated:** 2025-11-10
**Next Review:** After Phase 1 completion
