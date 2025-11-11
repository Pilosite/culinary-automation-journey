# 🚀 Culinary Automation - Dev Quickstart Sheet

**Version:** 1.1 | **Godot:** 4.3.1-stable | **For:** Developers & AI Code Generators

---

## ⚡ 5-Minute Setup

```bash
# 1. Clone & open
git clone <repo-url>
cd culinary-automation
godot --editor project.godot

# 2. Install Gut plugin (Asset Library → search "Gut 7.0.0")

# 3. Run tests
godot --headless --path . -s res://tests/test_suite.gd

# 4. Run game
# Press F5 in Godot Editor
```

---

## 📂 Essential File Map

### Core Systems (Start Here)
```
autoloads/
  ├── game_manager.gd           🎮 Game state, seeding, run control
  ├── ai_review_manager.gd      🤖 AI integration (set debug_mode=true)
  └── analytics_manager.gd      📊 Metrics & export

systems/
  ├── task_queue_manager.gd     ⚙️ Core automation engine
  └── replay_manager.gd         🎬 Replay recording

stations/
  └── base_station.gd           🏭 FSM template for all stations
```

### Data Definitions
```
data/
  ├── recipes/recipe_*.json     🍔 Recipe definitions
  ├── cards/card_*.json         🃏 Card actions
  └── stations/station_*.json   🏭 Station configs
```

---

## 🧪 Top 3 Critical Tests

| Test | File | What It Validates |
|------|------|-------------------|
| `test_no_deadlocks()` | `tests/test_suite.gd` | Task queue doesn't freeze |
| `test_service_completion_under_10min()` | `tests/test_suite.gd` | Full service runs to completion |
| `test_minimum_satisfaction_3_0()` | `tests/test_suite.gd` | Satisfaction calculation works |

**Run:** Scene → Run Gut Tests (or `godot --headless -s res://tests/test_suite.gd`)

---

## 🔧 Quick Config Toggles

### Enable AI Debug Mode (No API Calls)
```gdscript
# res://autoloads/ai_review_manager.gd
var debug_mode: bool = true  # ← Change this
```

### Enable Replay Recording
```gdscript
# In any scene startup
ReplayManager.start_recording()
```

### Set Deterministic Seed
```gdscript
# For reproducible runs
GameManager.start_new_run(1234567890)
```

---

## 🏗️ Build & Export Pipeline

### Web (HTML5)
```bash
godot --headless --export "HTML5" builds/web/index.html
```

### Windows
```bash
godot --headless --export "Windows Desktop" builds/windows/game.exe
```

### Run Tests in CI
```bash
godot --headless --path . -s res://tests/test_suite.gd
```

---

## 📊 Key Performance Targets

| Metric | Target | Check With |
|--------|--------|------------|
| FPS | 60 (fallback 30) | Godot Profiler |
| Memory | < 500 MB | Monitor panel |
| Web Load | < 10s | Chrome DevTools |
| AI Latency | < 3s | HTTPRequest logs |

---

## 🐛 Common Issues & Fixes

| Problem | Solution |
|---------|----------|
| "Gut not found" | Install from Asset Library (v7.0.0) |
| "HTTPRequest timeout" | Set `debug_mode = true` in AIReviewManager |
| "Scene won't start" | Check Project Settings → Main Scene is set |
| Autoload missing | Project Settings → Autoload → verify 5 singletons |

---

## 📖 Full Documentation

**Developer Companion:** `Culinary_Automation_Developer_Companion_v1.md`  
**GDD:** `GDD_v3.2.1_Studio_Edition.md`

---

## 🎯 First Day Checklist

- [ ] Clone repo & open in Godot 4.3.1
- [ ] Install Gut plugin 7.0.0
- [ ] Run test suite (all pass)
- [ ] Set `debug_mode = true` in AIReviewManager
- [ ] Run game (F5) - should reach main menu
- [ ] Read `base_station.gd` to understand FSM pattern
- [ ] Read `task_queue_manager.gd` to understand core loop
- [ ] Export web build successfully

---

**🚦 Status:** Production Ready | **📧 Questions?** Check GDD + Dev Companion first

**Built for Claude Code & Human Devs** 🤖🧑‍💻
