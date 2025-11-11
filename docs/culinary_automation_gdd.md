# Culinary Automation - Game Design Document

## 📄 Document Metadata

**Version**: `v3.2.1-STUDIO`  
**Semantic Version**: 3.2.1 (MAJOR.MINOR.PATCH)  
**Build**: STUDIO-GRADE-HANDOFF  
**Commit SHA**: `[PIPELINE_PLACEHOLDER]`  
**Date**: November 10, 2025  
**Status**: 🔒 LOCKED FOR PRODUCTION  
**Authors**: Antoine (WEnvision) + Claude (Anthropic)  
**Target Platform**: PC/Web (Godot 4 HTML5)  
**Estimated Development**: 12 weeks MVP  
**Narrative Tone**: Light satire with grounded simulation depth — respects culinary craft while celebrating the absurdity of service chaos

**Document Roles** (navigation aid):
- 🧠 **Game Design** — Core mechanics, player experience, systemic loops
- ⚙️ **Technical** — Performance, architecture, implementation constraints
- 🎨 **Artistic** — Visual style, UI/UX, mood design
- 💬 **Narrative** — Tone, authenticity, customer feedback systems

**Version Variants**:
- `v3.2.1a-INTERNAL` — Canonical developer reference (AI code generation, Cursor, Claude Code)
- `v3.2.1b-STUDIO` — This document (team onboarding, external handoff, QA traceability)

---

## 🎭 Credits

**Game Design**: Antoine (WEnvision) + Claude (Anthropic)  
**Technical Architecture**: Godot 4 / GDScript foundation  
**AI Integration**: Anthropic Claude API (customer reviews)  
**Art Direction**: 2D pixel/sprite style (RimWorld-inspired unified view)  
**Target Audience**: Fans of Factorio, RimWorld, Overcooked, and authentic simulation

---

## 📋 Version History & Changelog

**v1.0** (May 2025)
- Initial concept: Deck-building + roguelike restaurant management
- Mixed automation with traditional card combat mechanics
- Food truck as starting point

**v2.0** (November 2025)
- Major pivot: Pure automation (Factorio-style) + contextual cards (not deck-building)
- Fast food MVP scope (instead of food truck)
- AI-powered customer feedback as core pillar
- Configuration phase introduced

**v3.0** (November 2025)
- RimWorld-style unified view specification
- Flow overlay system (toggle-based debugging)
- Simulation Mode (pre-service automation testing)
- Organic difficulty progression (reputation-based)
- Simplified AI integration (post-service batch reviews)
- Performance targets and safeguards defined
- Card edge case handling (graceful degradation)
- 5-phase tutorial with simulation
- Iteration UX tools (heatmap, replay, redesign)
- Emotional framing (3 mood states)

**v3.1** (November 2025) - **PRODUCTION POLISH**
- Version control and changelog added
- Design intent icons for clarity
- Analytics schema formalized
- Save/replay persistence model defined
- Accessibility and localization framework
- Testing strategy and success metrics
- Technical design companion outline
- Tagline and narrative hook

**v3.2** (November 2025) - **STUDIO GRADE**
- 🧠 Player progression curve clarified (meta-progression + campaign/sandbox structure)
- ⚙️ Simulation analytics loop micro-spec added
- 💬 AI Review API error handling contract defined
- 🎨 Overlay layer z-order hierarchy specified
- ⚙️ Event recording granularity for replay system detailed
- 🎨 Card localization strategy with placeholder syntax
- ⚙️ Deterministic seeding for reproducible testing
- ⚙️ Minimal dataset pack specification
- 🎨 Editorial refinements for production clarity
- 🎭 Credit section and narrative tone guidance

**v3.2.1** (November 2025) - **FINAL OPTIMIZATION**
- 🧠 Design intent markers reintroduced throughout (role-based navigation)
- ⚙️ Redundancy reduced (unified progression section)
- ⚙️ WebGL/browser performance targets specified (cache, CPU utilization)
- ⚙️ Semantic versioning + commit SHA placeholder for CI/CD integration
- 🎨 Document optimized for both AI generation and human team handoff

---

## 🎯 Tagline

**"Where precision meets pressure — automate the art of fast food."**

---

## Executive Summary

**Culinary Automation** is a hybrid automation-strategy game that merges kitchen engineering (Factorio/Satisfactory-style) with tactical service management through a dynamic, contextual card system. Players design automated culinary production chains during a configuration phase, then manage real-time service where cards represent available actions based on the current state of their restaurant.

🧠 **Core Systemic Loop**: Plan → Simulate → Execute → Review → Iterate

🎨 **Visual Style**: RimWorld-style unified top-down view with zoom in/out capabilities. Cute, simple, highly readable 2D sprites with clean UI.

⚙️ **Technical Foundation**: Godot 4 + GDScript, targeting 60 FPS with web export (HTML5)

💬 **AI Integration**: Post-service batch review generation for authentic customer feedback based on actual performance

---

## Core Vision

### The Unique Hook

**Culinary Automation** combines three distinct pleasures:

1. 🧠 **Planning Satisfaction** (Configuration Phase): Design efficient kitchen layouts and workflows like Factorio
2. 🧠 **Execution Flow** (Service Phase): Watch your automated systems handle orders smoothly in real-time
3. 🧠 **Tactical Intervention** (Card System): Strategically manage the dining room and handle crises through pausable card play

🧠 **Design Philosophy**: The magic happens in the tension between automation (kitchen) and improvisation (dining room), united by a shared pausable timeline and visible in a single, coherent view.

---

## What Makes This Game Special

### 1. 🎨 **Unified RimWorld-Style View**
Everything visible at once: kitchen automation, dining room service, staff movement, customer states. Zoom in for detail, zoom out for strategy. No split-screens, no view switching. Pure spatial clarity.

### 2. 🧠 **Contextual Card System**
Unlike traditional deck-builders, your "hand" dynamically reflects the current state of your restaurant. A table occupied by customers generates action cards specific to that table. Your cards are the available meaningful actions at any moment, not a random draw from a predetermined deck.

### 3. 🧠 **Pre-Service Configuration with Simulation Mode**
Before each service, you design your kitchen layout and dining room setup. Then, you can **simulate recipe execution** to test your automation and identify bottlenecks—without real customers or time pressure. This is the core "engineering puzzle" where optimization matters.

### 4. 💬 **Real Culinary Authenticity**
Recipes based on actual cooking techniques. AI judges dishes based on proper execution, ingredient quality, and timing. Customer feedback reflects what was actually served, not generic praise/criticism.

### 5. 🧠 **Organic Difficulty Progression**
Difficulty scales naturally across runs based on your reputation, not scripted rush curves. Early games = few customers, room to learn. Later games = high volume, demanding patrons. Real-world data inspires customer patterns.

### 6. ⚙️ **Smart Automation Without Micromanagement**
Design the system once, it runs automatically. Intervention is the exception for optimization or crisis management, not constant manual control. Flow overlays (RimWorld-style) reveal bottlenecks when needed.

---

## Core Gameplay Loop

### The Three Phases

#### Phase 1: Configuration (Pre-Service)
**Duration**: Unlimited time, no pressure  
**What You Do**:
- Design kitchen layout on grid (place equipment, storage, workstations)
- Plan production workflows (ingredient flow, cooking stations, plating areas)
- Configure dining room (table placement, decor, ambiance elements)
- Review menu and recipes
- 🧠 **SIMULATION MODE**: Test automation by running recipes without customers
  - Observe ingredient flow, task execution, timing
  - Identify bottlenecks (stations overloaded, long walking distances)
  - Iterate layout until satisfied
- Check staff stats and equipment

**Goal**: Create efficient systems that will handle service automatically

**The Pleasure**: Spatial puzzle solving, workflow optimization, safe experimentation

🎨 **Mood**: Calm, thoughtful, anticipatory | Music: Ambient, gentle | Colors: Warm yellows, oranges

---

#### Phase 2: Service Execution (Real-Time with Pause)
**Duration**: 2 hours game time (5-10 minutes real time for MVP)  
**What You Do**:
- Time flows in real-time (pausable anytime)
- Kitchen automation executes orders automatically
- Dining room generates contextual action cards
- Play cards to manage service (seat customers, take orders, serve, handle issues)
- Auto-pause triggers on critical events
- Manually pause anytime to plan next moves
- Toggle flow overlays to debug automation if issues arise

**Goal**: Satisfy customers through smooth service while maintaining kitchen efficiency

**The Pleasure**: Watching your machine work + tactical decision making + managing controlled chaos

🎨 **Mood**: Focused, slightly tense, rhythmic satisfaction | Music: Upbeat, dynamic | Colors: Neutral blues/greens, warming to orange during rush

---

#### Phase 3: Review & Iteration
**Duration**: Post-service summary  
**What You Do**:
- Review AI-generated customer feedback (Google review-style)
- Analyze service metrics (satisfaction, revenue, efficiency)
- View heatmap (where staff spent time, idle zones)
- Replay timeline (scrub through service to review critical moments)
- Identify bottlenecks and improvement opportunities
- Unlock new equipment/recipes/techniques (meta-progression)
- **One-Click Redesign**: Load current layout into configuration phase
- **Quick Retry**: Run again with same layout to test improvements

**Goal**: Learn from feedback and optimize for next service

**The Pleasure**: Concrete improvement path, "aha!" moments about better strategies, visible progress

🎨 **Mood**: Reflective, optimistic, learning-focused | Music: Mellow, uplifting | Colors: Soft purples, blues, pastels

---

## 🧠 Player Progression & Campaign Structure

### Unified Progression System

**Reputation-Driven Scaling** (2.5-5.0 stars):
- Starts at 3.0★ (neutral restaurant, learning phase)
- Each successful service (≥4.0 satisfaction): +0.1 to +0.3 reputation
- Poor service (<3.5 satisfaction): -0.1 to -0.2 reputation
- Reputation persists across all sessions and save slots
- **Organic Difficulty**: Higher reputation = more customers, tougher expectations, better rewards

| Reputation | Customer Volume | Key Unlocks | Revenue/Tips |
|------------|-----------------|-------------|--------------|
| 2.5-2.9★   | 5-8 customers   | Basic menu only (Burger, Fries, Soda) | Base prices, 5-10% tips |
| 3.0-3.4★   | 10-15 customers | Double Burger, Onion Rings | +10% prices, 8-12% tips |
| 3.5-3.9★   | 15-22 customers | Chicken Sandwich, Salad, Better Grill | +15% prices, 10-15% tips |
| 4.0-4.4★   | 20-35 customers | Premium Burger, Milkshakes, Larger Dining Room, **Sandbox Mode** | +20% prices, 12-18% tips |
| 4.5-4.9★   | 35-50 customers | Specialty Menu, Decor Options, Staff Upgrades | +25% prices, 15-20% tips |
| 5.0★       | 50-60 customers | **All Content Unlocked**, Legendary Status | +30% prices, 20% tips |

**Unlock Categories**:
- 🧠 **Recipes**: Menu items at reputation thresholds (see table)
- ⚙️ **Equipment**: Revenue milestones ($2K/$5K/$10K) unlock better stations
- 🎨 **Decor**: Aesthetic & functional improvements (ambiance, turnover speed)
- 🧠 **Staff Skills**: Unlock through repeated use (Small Talk at 50 serves, Rush Order at 100 orders)

**Campaign vs Sandbox**:
- **Campaign** (default): Guided progression, tutorial, narrative framing, achievement tracking
- **Sandbox** (unlocked at 4.0★): All content available, no penalties, pure optimization focus

**Save Continuity**:
- Reputation/unlocks persist across sessions
- Each service = self-contained run with its own layout
- Save slots support multiple restaurant concepts
- No permadeath (failures reduce reputation only)
- Blueprints: Save/load layouts independently

---

## Visual Design & Player Experience

### RimWorld-Style Unified View

**Single View Philosophy**: Everything happens in one coherent spatial representation. No mode switching, no hidden information. If you can't see it, it doesn't exist in the game world.

**Zoom Levels**:
- **Far Zoom**: Entire restaurant visible, strategic overview (80% height of screen)
- **Default Zoom**: Kitchen + dining room comfortably visible (100% — MVP target)
- **Close Zoom**: Individual stations/tables, animation detail (150%)

**Camera Controls**:
- Pan: WASD or edge-scroll
- Zoom: Mouse wheel or +/- keys
- Quick Jump: Click minimap or press number keys (1-5 for key areas)

**Art Style**:
- 2D top-down sprites (RimWorld/Stardew Valley style)
- Simple, clean, readable at all zoom levels
- Clear visual state (idle/working/blocked/emergency)
- Consistent color language (red = problem, green = good, blue = customer need)
- Cute but not childish — respects player intelligence

**UI Design Principles**:
- ⚙️ Minimal HUD clutter (only essential info always visible)
- 🧠 Context-sensitive panels (appear when relevant, dismiss easily)
- 🎨 Clear hierarchy (game world primary, UI secondary)
- 🧠 Readable at web resolution (1280x720 minimum)

---

## Card System Deep Dive

### How Contextual Cards Work

**Core Concept**: Your "hand" is not a deck you draw from. It's a real-time representation of available actions in your restaurant.

**Card Generation Rules**:
1. **Entity-Based Cards**: Generated by restaurant elements in specific states
   - Table Occupied → "Take Order [Table X]", "Check On [Table X]"
   - Order Ready at Expo → "Serve [Dish] to [Table X]"
   - Dirty Table → "Clean [Table X]"
   - Waiting Customers → "Seat [Party of X]"

2. **Contextual Availability**: Cards appear/disappear as conditions change
   - Order taken → "Take Order" card vanishes, "Serve" appears later
   - Table cleaned → "Clean" card vanishes, "Seat" becomes available
   - Customer leaves → All cards for that table vanish

3. **Staff Skill Cards**: Special abilities based on server stats
   - "Small Talk" (Charisma 5+): Increase patience by 30 seconds
   - "Recommend Menu Item" (Knowledge 7+): Suggest high-margin dish
   - "Rush Order" (Management 6+): Prioritize kitchen task
   - Limited uses per service (cooldowns)

**Card Anatomy**:
```
┌─────────────────────┐
│ [Icon] ACTION NAME  │ ← Clear, verb-driven
├─────────────────────┤
│ Target: Table 3     │ ← Specific context
│ Server: Maria       │ ← Who executes
│ Time: ~15 seconds   │ ← Duration estimate
│                     │
│ [Effect Preview]    │ ← Expected outcome
└─────────────────────┘
Cost: 1 Action (Server Maria)
```

**Playing Cards**:
- **Click to Queue**: Card adds to server's action stack (up to Planning stat limit)
- **Drag to Reorder**: Rearrange queue before execution
- **Right-Click to Cancel**: Remove card from queue (refunds action)
- **Auto-Execute**: Server performs actions in queue order automatically
- **Manual Pause**: Plan multiple actions, unpause to watch execution

**Invalid Card Handling** (Graceful Degradation):
- **Scenario**: Card becomes invalid while queued (e.g., customer leaves before order taken)
- **Behavior**: 
  1. Auto-skip card with notification
  2. Server continues to next action in queue
  3. No penalty, no error state
- **Prevention**: Visual feedback when card validity at risk (e.g., customer patience timer)

---

## Kitchen Automation System

### Grid-Based Layout

**Grid Specs**:
- 1 meter × 1 meter cells
- Equipment can occupy 1-4 cells (1×1 to 2×2)
- Vertical layers: Low (floor), Medium (counters), High (wall-mounted)
- Collision: Chefs path around equipment, no clipping

**Equipment Types**:

**Storage & Prep**:
- **Ingredient Storage** (1×1): Holds raw ingredients (meat, vegetables, condiments)
- **Prep Station** (1×1): Chopping, mixing, portioning tasks
- **Fridge** (1×2): Cold storage for perishables, auto-refills from storage

**Cooking Stations**:
- **Grill** (2×1): Burgers, steaks, vegetables
- **Fryer** (1×1): Fries, chicken, onion rings
- **Flat Top** (2×1): Eggs, bacon, pancakes
- **Oven** (2×2): Baking, roasting, slow cooking (later tiers)

**Final Assembly**:
- **Plating Station** (1×1): Final dish assembly
- **Expo/Pass** (2×1): Completed dishes wait here for service
- **Drink Station** (1×1): Soda, shakes, coffee (automated dispense)

**Support**:
- **Trash Bin** (1×1): Dispose of waste, prevents clutter
- **Sink** (1×1): Cleaning equipment, hygiene score
- **Dishwasher** (2×1): Processes dirty dishes (later tiers)

**Placement Rules**:
- Equipment snaps to grid during configuration
- Visual validation (green = valid, red = blocked)
- Can't block all pathways (minimum 1-cell corridor)
- Heat sources (grill, fryer) require ventilation zone (1-cell clearance)

### Recipe Execution Flow

**Example: Burger + Fries Order**

1. **Order Received**: Customer orders "Burger Meal" (burger + fries + soda)
2. **Task Decomposition**: Recipe parsed into atomic tasks
   ```
   Burger:
   - Get bun (from storage)
   - Toast bun (on grill, 45 sec)
   - Get patty (from fridge)
   - Grill patty (on grill, 4 min)
   - Get toppings (from prep station)
   - Assemble (at plating station, 30 sec)
   
   Fries:
   - Get potatoes (from storage)
   - Cut fries (at prep station, 90 sec)
   - Fry (in fryer, 3 min)
   - Season (at prep station, 15 sec)
   
   Soda:
   - Dispense (at drink station, 5 sec)
   ```

3. **Task Scheduling**: Kitchen AI assigns tasks to chefs
   - Parallel execution where possible (patty + fries cook simultaneously)
   - Priority queue (tables with lower patience first)
   - Station availability (wait if grill occupied)

4. **Chef Behavior**:
   - **Pathfinding**: A* algorithm to nearest required station
   - **Task Execution**: Animation plays, timer counts down
   - **State Machine**: Idle → Walking → Working → Walking → Idle
   - **Carrying**: Chef visually holds ingredients/dishes while moving

5. **Quality Scoring** (Local, Not AI):
   ```
   Quality = (Timing Score × 0.5) + (Temp Score × 0.3) + (Freshness × 0.2)
   
   Timing Score: 
   - Perfect window (10/10): Within ±10% of target time
   - Acceptable (7/10): Within ±25%
   - Overcooked/undercooked (3/10): More than ±25% off
   
   Temp Score:
   - Served hot (10/10): <2 min since cooking
   - Warm (7/10): 2-5 min
   - Cold (3/10): >5 min
   
   Freshness:
   - Fresh ingredients (10/10): <1 day in storage
   - Acceptable (7/10): 1-3 days
   - Stale (3/10): >3 days
   ```

6. **Expo Signal**: Dish marked "Ready" at expo station
7. **Card Generation**: "Serve [Dish] to [Table X]" card appears in hand
8. **Service**: Player queues card, server delivers

### Flow Overlay System (RimWorld-Style)

**Toggle-able Debug Layers**:

**Ingredient Flow** (Press F1):
- Shows lines from storage → stations → expo
- Color-coded by ingredient type
- Arrow thickness = volume/frequency
- Identifies long paths (optimization opportunity)

**Task Queue** (Press F2):
- Visualizes pending tasks per station
- Red glow = overloaded (>5 tasks waiting)
- Yellow = moderate load (2-4 tasks)
- Green = healthy (<2 tasks)

**Chef Pathing** (Press F3):
- Shows recent movement trails
- Heatmap overlay: red = high traffic, blue = unused space
- Reveals congestion points (narrow corridors, shared stations)

**Temperature Zones** (Press F4):
- Color map: red = hot (grills/fryers), blue = cold (fridges)
- Shows heat spread (affects dish temp score)
- Helps optimize equipment placement

**Timing Analysis** (Press F5):
- Shows task duration bars above active stations
- Red = behind schedule, yellow = on time, green = ahead
- Identifies bottleneck stations (always red/yellow)

**Overlay Layer Stack** (Z-Order and Transparency):

| Layer | Render Order | Default Alpha | Toggle Key |
|-------|--------------|---------------|------------|
| Temperature Zones | 1 (bottom) | 40% | F4 |
| Chef Pathing Heatmap | 2 | 50% | F3 |
| Ingredient Flow Lines | 3 | 70% | F1 |
| Task Queue Glows | 4 | 80% | F2 |
| Timing Analysis Bars | 5 (top) | 90% | F5 |
| Debug Text/Numbers | 6 (always top) | 100% | F6 (toggle all) |

**Notes**:
- Overlays stack additively (can enable multiple simultaneously)
- Transparency adjustable in settings (40-100%)
- Press F6 to toggle all overlays off (clean view)
- Overlays hidden by default in service phase (avoid clutter)
- Accessible from pause menu during service

**Purpose**: These overlays are power-user tools for optimization. Casual players may never need them; expert players will use them to squeeze out 10% more efficiency.

---

## Simulation Mode (Pre-Service Testing)

### Core Functionality

**What It Does**:
- Run recipes through your kitchen automation **without customers**
- No time pressure, no service phase
- Focus purely on testing ingredient flow and task execution
- Identify bottlenecks before they cause customer dissatisfaction

**How It Works**:
1. Enter configuration phase
2. Build kitchen layout
3. Click "Simulate [Recipe Name]" button
4. Game spawns ingredients and executes recipe in real-time (speed adjustable)
5. Watch chefs move, cook, and deliver to expo
6. Review metrics (task times, station usage, path length)
7. Adjust layout and re-simulate

**Simulation Controls**:
- **Play/Pause**: Standard timeline controls
- **Speed**: 1× (real-time), 2×, 5×, 10× (fast observation)
- **Step Forward**: Advance one task at a time (debugging)
- **Loop**: Repeat recipe execution continuously (stress testing)

**Metrics Displayed**:
- **Total Time**: Recipe completion duration
- **Station Utilization**: % of time each station was active
- **Chef Idle Time**: % of time chefs were waiting or walking empty
- **Path Efficiency**: Total distance walked vs theoretical minimum
- **Bottleneck Report**: Station with longest queue (if any)

**Simulation Analytics Micro-Spec**:

**Logging Granularity**:
- **Per-Task**: Each atomic task logged with start time, duration, assigned chef, station used
- **Per-Recipe**: Aggregate stats for complete recipe execution (total time, quality score, efficiency metrics)
- **Per-Run**: Session data if looping recipes (average times, variance, outlier detection)

**Data Schema for SimulationSession**:
```json
{
  "session_id": "string (uuid)",
  "timestamp": "ISO 8601 datetime",
  "recipe_id": "string",
  "layout_hash": "string (md5 of equipment positions)",
  "execution_data": {
    "tasks": [
      {
        "task_id": "string",
        "type": "string (chop/grill/plate/etc)",
        "chef_id": "string",
        "station_id": "string",
        "start_time": "float (game seconds)",
        "duration": "float (seconds)",
        "walk_distance": "float (meters)",
        "wait_time": "float (seconds queued before start)"
      }
    ],
    "aggregate_metrics": {
      "total_time": "float",
      "chef_idle_percentage": "float",
      "station_utilization": {
        "station_id": "float (0-1)"
      },
      "path_efficiency_ratio": "float (actual/optimal)",
      "bottleneck_station": "string (station_id with max queue)"
    }
  },
  "loop_count": "int (if running multiple iterations)",
  "speed_multiplier": "float (1x, 2x, 5x, 10x)"
}
```

**Storage**:
- Local JSON files in `/user://simulations/` directory
- Retained for session only (cleared on game exit, unless "Save Simulation" clicked)
- Exportable to CSV for external analysis (optional feature)

**Use Cases**:
- Compare layout A vs B: run same recipe, review aggregate metrics
- Stress test: loop 10× executions, identify consistency issues
- Balance tweaking: adjust recipe timings, re-simulate to validate

---

## Service Phase: Real-Time Management

### Timeline System

**Shared Clock**: Both kitchen and dining room operate on one pausable timeline
- **Real-Time**: Time flows at 1:1 (1 real second = 1 game second) during service
- **Pause Anytime**: Spacebar or click pause button
- **Auto-Pause Triggers** (configurable):
  - New customer arrival (first 5 services only, tutorial)
  - Order ready at expo (optional, disabled by default)
  - Customer patience <20% (yellow warning, optional)
  - Emergency event (always: fire, equipment failure)

**Time Representation**:
- Game clock: "12:00 PM - 2:00 PM" (2 hours service window)
- Real duration: 5-10 minutes (fast food pace for MVP)
- Scalable: Later tiers may have 3-4 hour services, same real-time duration
- Time acceleration: Not available in service (only simulation mode)

**Execution During Pause**:
- World frozen (chefs, customers, timers all stopped)
- Player can queue cards freely
- Preview action outcomes (estimated times, satisfaction impact)
- Unpause to execute

---

### Customer Behavior

**Arrival Pattern**:
- Random intervals (Poisson distribution, λ = reputation-based)
- Party size: 80% solo/duo, 15% 3-4, 5% 5-6 (for fast food MVP)
- Peak hours: 12:15-12:45 PM and 1:15-1:45 PM (higher λ)
- Reputation impact:
  - 3.0★: 10-15 customers per service (calm)
  - 4.0★: 20-30 customers (moderate)
  - 5.0★: 40-60 customers (intense)

**Customer States** (Finite State Machine):
```
Waiting → Seated → Ordering → Waiting for Food → Eating → Paying → Leaving
          ↑                                                          ↓
          ← ← ← ← (If table full, joins waiting queue) ← ← ← ← ← ←
```

**Patience System**:
- Each state has patience timer (varies by customer profile)
- Patience drains in real-time (faster if ignored)
- Visual indicator: Green (happy) → Yellow (impatient) → Red (angry) → Leave (bad review)
- State-specific patience pools:
  - **Waiting to be seated**: 2-5 minutes (profile-dependent)
  - **Waiting to order**: 3-4 minutes
  - **Waiting for food**: 10-20 minutes (longest, most critical)
  - **Eating**: No patience drain (customers take their time)
  - **Waiting to pay**: 3-5 minutes

**Customer Profiles** (AI-defined personalities):
- **Chill Chris**: High patience, easy to please, generic reviews
- **Critic Carla**: Low patience, notices quality issues, detailed reviews
- **Speed Demon Sam**: Very low patience, only cares about fast service
- **Foodie Fran**: Medium patience, appreciates quality, gourmet vocabulary
- **Grumpy Greg**: Low patience, harsh reviews even on good service

Profiles randomly assigned on spawn, weighted by reputation:
- 3.0★: 60% Chill, 30% Speed, 10% others
- 4.0★: 40% Chill, 30% Critic, 20% Foodie, 10% Grumpy
- 5.0★: 20% Chill, 30% Critic, 30% Foodie, 20% Grumpy

**Order Selection**:
- Menu displayed when seated
- AI-assisted choice (based on profile + reputation)
  - Chill: Random item, accepts recommendations
  - Critic: Signature dish or complex item
  - Speed: Fastest item (fries, soda)
  - Foodie: Highest quality rating dish
- Player can influence via "Recommend" card (if unlocked)

---

### Dining Room Mechanics

**Table Management**:
- **States**: Available → Occupied → Eating → Dirty → Cleaning → Available
- **Table Capacity**: 2-seat, 4-seat, 6-seat (fast food MVP: mostly 2-4 seat)
- **Dirty Timer**: 5 minutes before complaint if not cleaned (yellow warning at 2 min)
- **Ambiance Score**: Influenced by cleanliness, decor, noise level
  - Clean tables: +2 per table
  - Dirty tables: -5 per table
  - Decor: +1 to +10 (depending on items placed in configuration)

**Service Actions** (via cards):
1. **Seat Customer**: Assign waiting customer to available table
   - Auto-matches party size to table capacity
   - Optimal: Small party in small table (efficient capacity use)
2. **Take Order**: Server approaches table, customer selects dish
   - Triggers kitchen task queue generation
3. **Check On Customer**: Small interaction, +10% patience buffer
   - Useful during long waits (kitchen delay)
4. **Serve Dish**: Deliver completed order from expo to table
   - Immediate satisfaction boost if served hot and on time
5. **Process Payment**: Customer pays, leaves tip, exits
   - Tip amount: 0-20% based on satisfaction score
6. **Clean Table**: Remove dishes, reset to "Available" state
   - Takes 15-30 seconds, must be done before reuse

**Emergency Cards** (rare, high-impact):
- **Handle Complaint**: Customer very unhappy, intervene to salvage satisfaction
  - Cost: Server time (1 minute), refund if necessary
  - Benefit: Prevent 1-star review, potential 3-star recovery
- **Comp Meal**: Offer free dish to upset customer
  - Cost: Revenue loss, kitchen task
  - Benefit: +30% satisfaction recovery
- **Call Manager**: Special card if player is "owner" (meta-progression unlock)
  - Cost: 1 action, 30 sec conversation
  - Benefit: Customer resets patience, guaranteed ≥3★ review

---

## AI Review System: Post-Service Feedback

### Integration Architecture

**When**: After service phase ends (all customers processed or 2-hour window closed)

**How**: Batch API call to Anthropic Claude

**Input Payload** (`/api/generate_batch_reviews`):
```json
{
  "restaurant_name": "string",
  "service_date": "YYYY-MM-DD",
  "customers": [
    {
      "profile": "Critic Carla",
      "order": "Double Burger Meal",
      "satisfaction_score": 8.5,
      "wait_times": {
        "seated": 45,
        "order_taken": 120,
        "food_received": 420,
        "payment": 90
      },
      "dish_quality": {
        "burger": {"timing": 9, "temp": 8, "freshness": 9},
        "fries": {"timing": 10, "temp": 9, "freshness": 8}
      },
      "ambiance_score": 7.5,
      "special_events": ["Server recommended burger", "Table cleaned promptly"]
    }
  ]
}
```

**Output** (JSON array of reviews):
```json
{
  "reviews": [
    {
      "customer_profile": "Critic Carla",
      "star_rating": 4,
      "review_text": "The Double Burger was cooked perfectly—juicy, flavorful, and served hot. Fries were crispy and fresh. Service was prompt despite a lunch rush. Only minor gripe: could use more seating.",
      "timestamp": "2025-11-10T13:45:00Z"
    }
  ]
}
```

**AI Prompt Engineering**:
- Provide customer profile archetype (tone/vocabulary guidance)
- Include specific performance data (not vague "good/bad")
- Request Google review style: 1-2 paragraphs, conversational, specific details
- Vary review length: 3-5 stars = detailed, 1-2 stars = often brief/angry
- Authenticity: Mix praise and criticism even in positive reviews

**Error Handling Contract**:

| Error Type | Detection | Fallback Behavior | Retry Strategy |
|------------|-----------|-------------------|----------------|
| **Timeout** | API call exceeds 30 seconds | Generate numeric ratings only (no text) | None (accept graceful degradation) |
| **Invalid JSON** | Response parsing fails | Retry once with truncated payload (max 50 customers) | 1 retry, then fallback to numeric |
| **Network Failure** | Connection lost mid-request | Cache batch locally for next run | Display "Reviews pending" in UI, auto-submit on next game launch |
| **Rate Limit** | HTTP 429 received | Queue for retry after cooldown (5 min) | Max 3 retries, then fallback |
| **API Key Invalid** | HTTP 401 | Disable AI reviews, show error in settings | Manual user action required |

**Graceful Degradation**:
- If AI unavailable, show numeric satisfaction scores + generic templated text:
  - "Customer satisfied" (≥7.5 satisfaction)
  - "Customer had issues" (<5.0 satisfaction)
- Never block game progression on AI failure
- Log failures for debugging, display friendly message ("AI reviews temporarily unavailable")

---

### Review Display

**UI Presentation**:
- Google Reviews-style card layout
- Star rating prominent (1-5 stars, half-stars allowed)
- Customer profile icon (small, not distracting)
- Review text (1-3 sentences, scannable)
- Timestamp (in-game date, not real-world)

**Aggregation**:
- Average rating displayed in large text (e.g., "4.2 ★")
- Distribution bar chart (how many 5★, 4★, etc.)
- Filter by rating (show only 1-2★ reviews to focus on problems)

**Emotional Framing**:
- High ratings (≥4.5): Celebratory language, upbeat music sting
- Medium (3.0-4.4): Neutral, constructive tone
- Low (<3.0): Empathetic framing ("Learn from this"), not punitive

**Actionable Insights** (derived from review content):
- "3 customers mentioned long wait times → Consider adding a second grill"
- "2 reviews praised your burger → Burger reputation +0.1"
- "1 complaint about cleanliness → Check table cleaning cadence"

---

## Tutorial: 5-Phase Onboarding

### Phase 1: Introduction (1 minute)
**Goal**: Understand the game concept  
**Content**:
- Welcome screen with tagline
- Brief explanation: "Design → Simulate → Serve → Improve"
- Visual: Split-screen showing kitchen (automation) and dining room (cards)
- Call-to-action: "Let's build your first kitchen!"

**Teaching Method**: Text + narrated animation (optional voiceover)

---

### Phase 2: Configuration Basics (2 minutes)
**Goal**: Learn to place equipment on the grid  
**Content**:
- Guided equipment placement (grill, prep station, storage, expo)
- Explain 1-meter grid, collision, pathfinding
- Build a simple burger kitchen (4-5 pieces of equipment)
- Visual feedback (green = valid placement, red = blocked)

**Teaching Method**: Interactive tutorial with hand-holding (equipment pre-selected, placement guided)

---

### Phase 3: Simulation Mode (3 minutes)
**Goal**: Understand recipe testing without pressure  
**Content**:
- Click "Simulate Burger" button
- Watch chef execute recipe automatically
- Explain task flow: Get ingredients → Cook → Plate → Expo
- Toggle flow overlay (F1) to see ingredient paths
- Identify bottleneck: "Your grill is far from storage—move it closer?"

**Teaching Method**: Observed automation + optional experimentation

**Key Insight**: "This is where you solve the puzzle—before customers arrive."

---

### Phase 4: First Service (4 minutes)
**Goal**: Experience real-time service with cards  
**Content**:
- 3 customers arrive (pre-scripted for tutorial)
- Cards appear: "Seat Customer", "Take Order", "Serve"
- Explain pause (spacebar), queue multiple actions
- Auto-pause when dish ready at expo
- Successfully serve all 3 customers

**Teaching Method**: Scaffolded challenge (forgiving patience timers, clear instructions)

**Success Moment**: "You did it! All customers happy. Now let's see what they thought..."

---

### Phase 5: Review & Iteration (2 minutes)
**Goal**: Learn from feedback and improve  
**Content**:
- Display AI-generated reviews (3 positive, tutorial mode)
- Show heatmap: "Your chef walked a lot—shorten paths?"
- Offer "One-Click Redesign" or "Next Service"
- If redesign: Load layout, suggest moving grill closer to storage
- Complete second service to show improvement

**Teaching Method**: Guided reflection + optional iteration

**End State**: Player understands full loop, ready for freeform play

---

## ⚙️ Save System & Replay Architecture

### Persistence Model

**Save Slot Structure**:
```
SaveSlot_01/
├── meta.json (reputation, unlocks, progression state)
├── blueprints/ (saved layouts, exportable/importable)
│   ├── fast_food_v1.json
│   ├── fast_food_optimized.json
├── sessions/ (completed service records)
│   ├── session_2025-11-10_12-00.json
│   └── session_2025-11-10_18-30.json
└── replays/ (timeline recordings for Review phase)
    ├── replay_2025-11-10_12-00.jsonl
    └── replay_2025-11-10_18-30.jsonl
```

**Meta Persistence** (`meta.json`):
```json
{
  "save_version": "3.2",
  "player_name": "string",
  "restaurant_name": "string",
  "reputation": 3.8,
  "total_services": 42,
  "total_revenue": 15420.50,
  "unlocks": {
    "recipes": ["burger", "double_burger", "fries", "onion_rings", "soda"],
    "equipment": ["grill_basic", "grill_fast", "fryer_large"],
    "decor": ["plant_small", "poster_vintage"],
    "staff_skills": ["small_talk", "recommend"]
  },
  "current_tier": "fast_food",
  "sandbox_unlocked": false
}
```

**Blueprint Format** (saved layouts):
```json
{
  "blueprint_name": "Optimized Burger Kitchen v2",
  "created": "2025-11-10T14:32:00Z",
  "grid_size": [20, 15],
  "equipment": [
    {
      "type": "grill",
      "position": [5, 3],
      "rotation": 0,
      "layer": "medium"
    }
  ],
  "dining_tables": [
    {
      "type": "table_2_seat",
      "position": [12, 8]
    }
  ]
}
```

### Event Recording for Replay

**Recorded Event Types** (timeline granularity):
- `OrderCreated`: Customer placed order (includes table, items, timestamp)
- `TaskStart`: Chef began task (task type, station, chef ID)
- `TaskComplete`: Task finished (duration, quality score)
- `CardPlayed`: Player queued action (card type, target, server)
- `CardExecuteStart`: Server began action
- `CardExecuteComplete`: Action finished
- `CustomerStateChange`: Patience tier change, satisfaction update
- `PauseToggle`: Game paused/unpaused by player
- `EmergencyEvent`: Fire, equipment failure, complaint
- `ServiceEnd`: Final timestamp, aggregate metrics

**Serialization Format**: JSONL (JSON Lines, one event per line)
```jsonl
{"timestamp": 145.3, "event": "OrderCreated", "table": 3, "customer": "Critic Carla", "order": ["burger", "fries"]}
{"timestamp": 146.1, "event": "TaskStart", "chef": "chef_01", "task": "grill_patty", "station": "grill_01"}
{"timestamp": 150.2, "event": "PauseToggle", "paused": true}
```

**Storage & Cleanup**:
- Replays stored per session in `/user://replays/`
- Retained for 7 days or until manual deletion
- Oldest replays auto-deleted if storage >100MB
- "Save Replay Permanently" button in Review phase (moves to `/user://saved_replays/`)

**Deterministic Testing**: All randomized systems (customer arrival, order selection, profile assignment) use **deterministic seeding per run**. Seed stored in session metadata for exact replay reproducibility.

---

## Card Localization Strategy

### Text Externalization

**Translation Files** (JSON per language):
```json
{
  "card_serve_dish": {
    "en": "Serve {dish_name} to Table {table_number}",
    "fr": "Servir {dish_name} à la Table {table_number}",
    "es": "Servir {dish_name} en la Mesa {table_number}",
    "de": "Serviere {dish_name} an Tisch {table_number}"
  },
  "card_take_order": {
    "en": "Take Order (Table {table_number})",
    "fr": "Prendre Commande (Table {table_number})",
    "es": "Tomar Pedido (Mesa {table_number})",
    "de": "Bestellung Aufnehmen (Tisch {table_number})"
  }
}
```

**Placeholder Syntax**:
- `{variable_name}` for dynamic data substitution
- Replaced at runtime with actual values (table numbers, dish names, customer names)
- Supports pluralization rules (e.g., "1 customer" vs "2 customers")

**Asset Translation**:
- UI text: Fully localized (menus, buttons, tooltips)
- Reviews: AI generates in target language (prompt includes language parameter)
- Tutorial: Subtitles + optional voiceover tracks per language

**Supported Languages (MVP)**:
- English (default)
- French (primary target audience)
- Spanish, German (post-MVP)

---

## Minimal Dataset Pack for Development

### Sample Data Files (for AI Code Generation Baseline)

**1. `recipes_sample.json`** (3 core recipes):
```json
{
  "recipes": [
    {
      "id": "burger",
      "name": "Classic Burger",
      "ingredients": ["bun", "patty", "lettuce", "tomato", "cheese"],
      "tasks": [
        {"type": "get", "item": "bun", "source": "storage"},
        {"type": "toast", "item": "bun", "station": "grill", "duration": 45},
        {"type": "grill", "item": "patty", "station": "grill", "duration": 240},
        {"type": "assemble", "station": "plating", "duration": 30}
      ],
      "target_time": 315,
      "price": 9.99
    },
    {
      "id": "fries",
      "name": "French Fries",
      "ingredients": ["potato", "oil", "salt"],
      "tasks": [
        {"type": "prep", "item": "potato", "station": "prep", "duration": 90},
        {"type": "fry", "item": "potato", "station": "fryer", "duration": 180},
        {"type": "season", "station": "prep", "duration": 15}
      ],
      "target_time": 285,
      "price": 3.99
    },
    {
      "id": "soda",
      "name": "Soda",
      "ingredients": ["syrup", "carbonated_water"],
      "tasks": [
        {"type": "dispense", "station": "drink_station", "duration": 5}
      ],
      "target_time": 5,
      "price": 2.49
    }
  ]
}
```

**2. `cards_mvp.json`** (20 core cards):
```json
{
  "cards": [
    {
      "id": "seat_customer",
      "name": "Seat Customer",
      "type": "entity",
      "cost": 1,
      "duration": 10,
      "conditions": ["waiting_customer_exists", "table_available"]
    },
    {
      "id": "take_order",
      "name": "Take Order",
      "type": "entity",
      "cost": 1,
      "duration": 30,
      "conditions": ["table_occupied", "order_not_taken"]
    },
    {
      "id": "serve_dish",
      "name": "Serve Dish",
      "type": "entity",
      "cost": 1,
      "duration": 15,
      "conditions": ["dish_ready_at_expo", "customer_waiting"]
    },
    {
      "id": "clean_table",
      "name": "Clean Table",
      "type": "entity",
      "cost": 1,
      "duration": 20,
      "conditions": ["table_dirty"]
    },
    {
      "id": "check_on_customer",
      "name": "Check On",
      "type": "skill",
      "cost": 1,
      "duration": 20,
      "conditions": ["table_occupied"],
      "effect": {"patience_bonus": 10}
    }
  ]
}
```

**3. `customers_demo.json`** (5 personality archetypes):
```json
{
  "profiles": [
    {
      "id": "chill_chris",
      "name": "Chill Chris",
      "patience_multiplier": 1.5,
      "satisfaction_threshold": 6.0,
      "review_style": "casual",
      "vocabulary": ["pretty good", "decent", "not bad", "enjoyed"]
    },
    {
      "id": "critic_carla",
      "name": "Critic Carla",
      "patience_multiplier": 0.8,
      "satisfaction_threshold": 8.0,
      "review_style": "analytical",
      "vocabulary": ["perfectly cooked", "underwhelming", "execution", "technique"]
    },
    {
      "id": "speed_demon_sam",
      "name": "Speed Demon Sam",
      "patience_multiplier": 0.5,
      "satisfaction_threshold": 6.5,
      "review_style": "brief",
      "vocabulary": ["fast", "slow", "quick", "waited forever"]
    },
    {
      "id": "foodie_fran",
      "name": "Foodie Fran",
      "patience_multiplier": 1.2,
      "satisfaction_threshold": 8.5,
      "review_style": "gourmet",
      "vocabulary": ["umami", "mouthfeel", "plating", "elevated"]
    },
    {
      "id": "grumpy_greg",
      "name": "Grumpy Greg",
      "patience_multiplier": 0.7,
      "satisfaction_threshold": 9.0,
      "review_style": "harsh",
      "vocabulary": ["disappointing", "barely acceptable", "subpar", "expected better"]
    }
  ]
}
```

**Purpose**: These files establish a shared baseline for code generation tools (Claude Code, Cursor, Windsurf) and human developers. They ensure consistent data structure assumptions across all modules.

---

## ⚙️ Performance & Technical Specifications

### Target Benchmarks (Post-Launch Validation)

**Frame Rate**:
- 60 FPS minimum (web export, 1280×720 resolution)
- 30 FPS acceptable on low-end hardware (mobile fallback)
- Frame drops <5% during peak load (15+ active entities)

**Load Times**:
- Scene transition: <1 second
- Save/load: <2 seconds
- Web export initial load: <10 seconds (target: 5 seconds)

**Memory (RAM)**:
- Godot process: <512 MB RAM
- Browser footprint (web): <256 MB allocated
- No memory leaks (24-hour stress test)

**WebGL/Browser Specific**:
- **Cache Strategy**: 
  - Texture atlas cached in browser (persistent across sessions)
  - Audio files: lazy load + cache on first play
  - Target cache size: <30 MB
- **CPU Utilization**:
  - Single-thread target: <70% on 2.0 GHz processor
  - Physics/pathfinding: <20% CPU budget
  - Rendering: <40% CPU budget
  - Game logic: <10% CPU budget
- **WebGL Context**:
  - Max draw calls per frame: 200 (batching enforced)
  - Shader complexity: Medium (no complex post-processing)
  - Texture memory: <128 MB VRAM budget
- **Browser Compatibility**:
  - Chrome/Edge 90+ (WebGL 2.0)
  - Firefox 88+ (WebGL 2.0)
  - Safari 14+ (WebGL 2.0 with fallbacks)

**Entity Limits (MVP)**:
- Frame drops <5% during peak load (15+ active entities)

**Load Times**:
- Scene transition: <1 second
- Save/load: <2 seconds
- Web export initial load: <10 seconds (target: 5 seconds)

**Memory**:
- Godot process: <512 MB RAM
- Browser footprint (web): <256 MB allocated
- No memory leaks (24-hour stress test)

**Entity Limits (MVP)**:
- Max customers simultaneously: 12 (fast food tier)
- Max kitchen tasks queued: 50
- Max cards in hand: 20
- Max overlays active: 3 (performance safeguard)

**AI API Usage**:
- Max customers per review batch: 50
- Request timeout: 30 seconds
- Retry limit: 3 attempts
- Monthly API cost target: <$50 (assuming 1000 sessions/month)

---

### Godot 4 Technical Architecture

**Project Structure**:
```
/culinary_automation/
├── assets/
│   ├── sprites/ (characters, equipment, UI)
│   ├── audio/ (music, SFX)
│   └── fonts/
├── scenes/
│   ├── main.tscn (entry point)
│   ├── configuration_phase.tscn
│   ├── service_phase.tscn
│   ├── review_phase.tscn
│   └── tutorial.tscn
├── scripts/
│   ├── autoload/ (singletons: GameManager, SaveSystem, AIReviewService)
│   ├── entities/ (Chef, Customer, Table, Equipment)
│   ├── systems/ (KitchenAutomation, CardSystem, PathfindingManager)
│   ├── ui/ (HUD, CardHand, Overlays, MenuScreens)
│   └── data/ (RecipeDatabase, CustomerProfiles, Analytics)
├── data/ (JSON files: recipes, cards, customers, translations)
└── project.godot
```

**Core Singletons (Autoload)**:
- `GameManager.gd`: Phase transitions, timeline control, pause/unpause
- `SaveSystem.gd`: Load/save slots, blueprints, replay recording
- `AIReviewService.gd`: HTTP requests to Claude API, error handling
- `EventBus.gd`: Signal hub for cross-system communication (decoupled architecture)

**Naming Conventions**:
- Scenes: `snake_case.tscn`
- Scripts: `PascalCase.gd` for classes, `snake_case.gd` for utilities
- Nodes: `PascalCase` (e.g., `KitchenGrid`, `CardHand`)
- Signals: `snake_case_past_tense` (e.g., `order_created`, `card_played`)

**File Size Limits**:
- Single script: <500 lines (refactor into modules if exceeded)
- Single scene: <100 nodes (split into subscenes if exceeded)
- Texture atlas: <2048×2048 pixels (performance)

---

## Accessibility & Inclusivity

### Visual Accessibility

**Color Blindness Support**:
- Never rely on color alone (use icons + text labels)
- Red/green states also indicated by shape (circle = good, triangle = warning, X = bad)
- High-contrast mode available (settings toggle)
- Colorblind-safe palettes (Deuteranopia, Protanopia tested)

**Text Readability**:
- Minimum font size: 14px (UI text), 18px (card text)
- Dyslexia-friendly font option (OpenDyslexic)
- Adjustable text size (80% - 150% scale)
- High-contrast text backgrounds (optional dark overlay)

**UI Scaling**:
- 3 preset sizes: Normal (100%), Large (125%), Extra Large (150%)
- All UI elements scale proportionally (no breakage)

---

### Motor Accessibility

**Input Options**:
- Full keyboard support (no mouse required)
- Gamepad support (D-pad navigation, button mapping)
- One-handed mode (all actions accessible with left hand or right hand only)
- Rebindable keys (customizable shortcuts)

**Timing Adjustments**:
- Slow Mode: Game speed 50% (accessible setting, not cheat)
- Extended patience timers (1.5× normal for accessibility mode)
- No forced quick-time events or twitch reflexes

---

### Cognitive Accessibility

**Tutorial Pacing**:
- Skippable for experienced players
- Repeatable at any time (help menu)
- Step-by-step text + visual demonstrations

**Complexity Management**:
- Gradual introduction of mechanics (not overwhelming)
- Optional "Simple Mode" (fewer card types, slower service pace)
- Clear feedback (every action has visible result)

**Save System**:
- Auto-save every 5 minutes (no progress loss)
- Multiple manual save slots (experiment without risk)
- "Undo Last Service" option (revert to pre-service state if disaster)

---

## Testing Strategy & Success Metrics

### Automated Test Coverage

**Unit Tests** (Godot GDUnit):
- Recipe parsing and task generation
- Chef pathfinding logic (A* validation)
- Card condition evaluation (context matching)
- Quality scoring formulas (timing/temp/freshness)
- Save/load serialization (no data loss)

**Integration Tests**:
- Kitchen → Dining communication (order flow end-to-end)
- AI API error handling (timeout, invalid JSON, network failure)
- Replay system (event recording and playback determinism)
- Pause/unpause synchronization (no state desync)

**Performance Tests**:
- Frame rate under load (15 customers, 10 orders queued)
- Memory leak detection (1000 service cycles)
- Web export bundle size (<50 MB target)

**Deterministic Seeding**: All randomized systems use deterministic seeding per run for consistent replay testing. Seed stored in session metadata. Example: `seed = hash(player_name + service_date + run_count)`. This ensures identical customer arrivals and orders for replay validation.

---

### Playtesting & Validation

**Alpha Testing Goals** (Internal, Weeks 10-11):
- Core loop playable (Configuration → Service → Review)
- No crashes or blocking bugs
- Simulation mode functional
- AI reviews generating correctly

**Beta Testing Goals** (External, Week 12):
- 20+ players test full MVP
- Collect feedback on difficulty curve
- Identify UX friction points
- Validate tutorial clarity

**Success Metrics** (Post-Launch):
- **Retention**: 60% of players complete ≥3 services (engaged with loop)
- **Session Length**: Average 20-30 minutes (healthy engagement)
- **Reputation Progression**: 50% of players reach 4.0★ within 10 services
- **Simulation Usage**: 70% of players use simulation mode at least once (feature discovery)
- **Review Authenticity**: 80% of players agree AI reviews feel "realistic" (survey question)

---

## Appendices

### Appendix A: Analytics & Telemetry Schema

**Event Tracking** (anonymized, GDPR-compliant):
```json
{
  "session_id": "uuid",
  "timestamp": "ISO 8601",
  "event_type": "string",
  "data": {
    "phase": "configuration | service | review",
    "reputation": 3.8,
    "service_duration": 420,
    "customers_served": 15,
    "satisfaction_avg": 8.2,
    "simulation_used": true,
    "cards_played": 42,
    "pauses_used": 7
  }
}
```

**Aggregate Metrics** (dashboard for post-launch analysis):
- Average service duration by reputation tier
- Most-used cards (identify core mechanics)
- Bottleneck stations (inform balance patches)
- Tutorial completion rate (identify drop-off points)
- Simulation usage correlation with success (validate feature value)

---

### Appendix B: Save/Load Data Structures

**(Covered in "Save System & Replay Architecture" section above)**

---

### Appendix C: Localization & Text Management

**(Covered in "Card Localization Strategy" section above)**

---

### Appendix D: Testing & Quality Assurance

**(Covered in "Testing Strategy & Success Metrics" section above)**

---

### Appendix E: Technical Design Companion (TDD Outline)

**Purpose**: This GDD focuses on gameplay and player experience. A separate Technical Design Document (TDD) should detail:

**1. System Architecture**:
- Class diagrams (UML for core systems)
- Data flow diagrams (kitchen → expo → service)
- Dependency injection patterns (decoupled modules)

**2. Algorithms**:
- A* pathfinding implementation (grid-based, diagonal movement)
- Task scheduling (priority queue, parallel execution)
- Quality scoring formulas (detailed breakdown)

**3. Performance Optimization**:
- Object pooling (customers, cards, UI elements)
- LOD system (sprite detail reduction at far zoom)
- Spatial partitioning (quadtree for collision detection)

**4. Networking** (if multiplayer post-MVP):
- Client-server architecture
- State synchronization
- Latency compensation

**5. Build & Deployment**:
- CI/CD pipeline (automated testing, web export)
- Version control (Git branching strategy)
- Release checklist (QA, asset validation)

This GDD provides **sufficient detail for implementation**, but the TDD should handle **low-level technical decisions**. Recommended: Write TDD concurrently with Phase 1 development.

---

## Glossary of Terms

**Action Queue / Stack**: List of cards player queued for server to execute sequentially

**Ambiance**: Restaurant atmosphere factors (cleanliness, decor, lighting) affecting customer satisfaction

**Auto-Pause**: Automatic game pause triggered by critical events (customer arrival, dish ready, emergencies)

**Bottleneck**: Station or process that limits overall throughput (e.g., grill handling too many tasks)

**Card**: Represents an available action in the dining room (contextual, not randomly drawn)

**Chef**: Kitchen staff character who executes cooking tasks via automation

**Configuration Phase**: Pre-service period where player designs kitchen/dining room layout

**Contextual Card**: Card that appears/disappears based on current game state (e.g., "Take Order Table 2" only exists if Table 2 is occupied and ready)

**Cooldown**: Recharge time before a special ability card can be used again

**Customer Profile**: AI-defined personality affecting preferences, patience, and review style

**Deterministic Seeding**: Using fixed random seeds per session for reproducible testing and replay validation

**Dirty Table**: Table state after customers leave, must be cleaned before reuse (5-minute timer before complaint)

**Dining Room**: Front-of-house area with tables, customers, and service interactions

**Dish Ready Signal**: Kitchen notification that order is complete and ready to serve

**Entity Card**: Card representing a restaurant element (table, customer, menu item)

**Equipment**: Kitchen tools and appliances (grill, fryer, prep station, storage)

**Expo / Pass**: Station where completed dishes wait for service to pick up

**Flow Overlay**: Toggle-able visualization showing ingredient/task flow, bottlenecks, and pathfinding (RimWorld-style filter)

**Graceful Degradation**: System behavior when cards become invalid mid-execution (auto-skip, convert, or remove)

**Grid**: 2D spatial layout system for placing equipment and furniture

**Hand**: Current set of available cards (dynamic, not fixed deck)

**Heatmap**: Visualization showing where staff spend time (red = high traffic, blue = low traffic)

**Kitchen**: Back-of-house area where food preparation automation occurs

**Layer**: Vertical placement level (Low/Medium/High) for equipment on same grid cell

**LOD (Level of Detail)**: Performance optimization reducing animation/sprite complexity when zoomed out

**Local Quality Scoring**: Formula-based dish evaluation during service (not AI-based, for performance)

**Meta-Progression**: Persistent unlocks and reputation across multiple services (recipes, equipment, staff skills)

**MVP**: Minimum Viable Product - Fast food restaurant with core systems functional

**Order**: Customer's food request, creates task queue in kitchen

**Organic Difficulty**: Difficulty scaling based on player reputation across runs, not scripted per-service

**Pathfinding**: Algorithm for chef/server movement between locations (A* algorithm)

**Phase**: Game stage (Configuration, Service Execution, Review)

**Placeholder Syntax**: Text format for dynamic data substitution in localization (e.g., `{table_number}`)

**Planning Stat**: Server attribute determining max action queue size (1-10 scale)

**Priority**: Order importance level (affects kitchen task selection)

**Quality Score**: Locally evaluated dish rating (0-10) based on execution (AI evaluates post-service for reviews)

**Recipe**: Data definition of dish (ingredients, steps, timings, techniques)

**Reputation**: Player's restaurant rating (2.5-5.0) affecting customer volume and expectations

**Review**: AI-generated customer feedback (Google review style, star rating + text) produced post-service

**Rush Order**: Priority kitchen task for time-sensitive customers (card action)

**Sandbox Mode**: Unrestricted play mode with all content unlocked (requires 4.0★ reputation to unlock)

**Satisfaction**: Aggregate customer happiness score (0-10) determining rating and tips

**Server**: Front-of-house staff executing dining room card actions

**Service Phase**: Real-time gameplay period when customers are being served

**Simulation Mode**: Pre-service testing of automation without customers or time pressure (key innovation)

**Skill Card**: Special ability card unlocked by staff stats (Small Talk, Recommend, etc.)

**Stack**: See Action Queue

**Station**: Specific kitchen equipment type (grill, prep table, sink, etc.)

**Table State**: Current status (Available, Occupied, Eating, Dirty, Cleaning)

**Task**: Individual step in recipe execution (chop onions, grill patty, plate dish)

**Task Queue**: Kitchen's ordered list of pending cooking tasks

**Tier**: Restaurant progression level (Food Truck → Fast Food → ... → Fine Dining)

**Timeline Replay**: Scrubber interface to review service moment-by-moment with event annotations

**Timeline**: Shared game clock for both kitchen and dining room (pausable)

**Tips**: Additional revenue based on customer satisfaction

**Workstation**: Area where chef performs specific type of task

**Z-Order**: Rendering layer priority (which overlays appear on top of others)

---

## Closing Notes

### Core Design Philosophy

**Culinary Automation** succeeds by respecting the player's time and intelligence:
- 🧠 **No Busywork**: Automation handles repetition, player focuses on strategy
- 🧠 **No Unfair RNG**: Outcomes follow logical rules (good execution = good results)
- 🧠 **No Grinding**: Improvement comes from knowledge and optimization, not time investment
- 🎨 **Clear Feedback**: Every decision has visible consequences, player learns quickly
- 🧠 **Safe Practice Space**: Simulation mode allows risk-free experimentation

### What Makes This Game Special (Summary)

1. 💬 **Real Culinary Simulation**: Not a toy cooking game, actual techniques and recipes
2. 🧠 **Dual Gameplay**: Engineering puzzle (kitchen) + tactical card system (service)
3. 🎨 **Unified RimWorld View**: Everything visible, zoom in/out for detail/strategy
4. 🧠 **Simulation Mode**: Test automation before real service (key innovation)
5. 💬 **AI-Powered Authenticity**: Functional judge generating specific feedback, not decorative flavor
6. 🧠 **Organic Difficulty**: Natural scaling based on reputation, not artificial walls
7. 🧠 **Configuration + Execution Loop**: Plan → Test → Execute → Learn → Iterate
8. 🎨 **Accessible Depth**: Easy to start, hours to master, satisfying at all skill levels

### Document Status

**Version**: `v3.2.1-STUDIO` (Semantic: 3.2.1)  
**Status**: 🔒 LOCKED FOR PRODUCTION  
**Last Updated**: November 10, 2025  
**Commit SHA**: `[PIPELINE_PLACEHOLDER]`  
**Ready For**: AI code generation (Claude Code, Cursor, Windsurf), Human development teams, External collaborators, QA/Testing teams

All core systems are specified in production-grade detail. The document addresses:
- ✅ 🎨 Visual design (RimWorld-style unified view)
- ✅ 🎨 Flow overlay system with z-order hierarchy
- ✅ 🧠 Unified progression system (single table, no redundancy)
- ✅ 🧠 Campaign vs Sandbox structure
- ✅ 💬 AI integration with complete error handling contract
- ✅ ⚙️ Performance targets (WebGL/browser cache, CPU utilization, memory footprint)
- ✅ 🎨 Card edge cases and localization strategy
- ✅ 🧠 Tutorial with simulation mode (5-phase onboarding)
- ✅ 🎨 Iteration UX (heatmap, replay with event granularity, one-click redesign)
- ✅ 🎨 Emotional framing (3 mood states with design intent markers)
- ✅ ⚙️ Technical architecture (Godot 4, deterministic seeding, naming conventions)
- ✅ ⚙️ Production polish (semantic versioning, analytics with micro-spec, testing, accessibility)
- ✅ 🧠 **Final optimization** (role-based navigation via design markers, CI/CD integration placeholders)

### Next Steps for Development

1. ✅ **GDD Finalized** (this document)
2. 🔄 **Set up Godot project** (directory structure, version control, import minimal dataset pack)
3. 🔄 **Implement Phase 1** (foundation: grid, camera, time, pathfinding)
4. 🔄 **Implement Phase 2** (kitchen automation, one recipe working with deterministic seeding)
5. 🔄 **Implement Phase 3** (simulation mode with flow overlays and analytics logging)
6. 🔄 **Implement Phase 4** (card system with localization support, dining room service)
7. 🔄 **Integrate** (kitchen ↔ dining communication, event recording for replay)
8. 🔄 **Add AI** (post-service review generation with full error handling)
9. 🔄 **Create tutorial** (5-phase onboarding)
10. 🔄 **Build review tools** (heatmap, replay with JSONL timeline, iteration UX)
11. 🔄 **Polish and balance** (assets, audio, tuning, accessibility testing)
12. ✅ **Launch MVP** (fast food restaurant, web-playable, all systems validated)

---

**Good luck, and may your kitchens run smoothly! 🍔👨‍🍳**

*This document represents the complete, studio-grade design vision for Culinary Automation MVP. Version 3.2.1 incorporates all strategic feedback, production polish, and final optimizations for maximum clarity and implementation readiness. The game is designed to be developed iteratively, with each phase building on previous work, culminating in a polished, replayable experience that teaches real culinary principles through engaging automation and tactical gameplay.*

*Version 3.2.1 includes critical refinements for production handoff: unified progression system (no redundancy), WebGL/browser performance targets (cache, CPU, memory), design intent markers for role-based navigation (🧠 ⚙️ 🎨 💬), semantic versioning with CI/CD integration placeholders, and optimized structure for both AI-assisted code generation and human team collaboration. The document is production-bulletproof and ready for immediate implementation.*