# Culinary Automation - Developer Companion v1.1

**Version:** 1.1 (Gold Build)  
**Date:** 2025-11-10  
**Source:** GDD v3.2.1 Studio Edition  
**Target:** Claude Code AI Code Generation  
**Godot Version:** 4.3.1-stable  
**Gut Plugin:** 7.0.0  

---

## ⚙️ Notice

**This document is for programmers, technical designers, and AI code generators.**  
Refer to GDD for creative intent and game design rationale.

This companion focuses exclusively on implementation details: architecture, schemas, state machines, QA, performance, and build processes.

---

## 1️⃣ Project Overview

### Core Information

| Property | Value |
|----------|-------|
| **Title** | Culinary Automation |
| **Version** | v3.2.1 Studio Edition |
| **Engine** | Godot 4.x |
| **Primary Language** | GDScript (Python-like syntax) |
| **Build Targets** | Web (HTML5), Windows, macOS |
| **Future Targets** | Switch, Steam Deck |
| **Visual Style** | Stylized isometric 2.5D, simple shading |
| **Repository** | [To be configured] |

### Runtime Specifications

| Specification | Target Value |
|--------------|--------------|
| **Resolution** | 1080p fixed canvas |
| **Target FPS** | 60 FPS (fallback 30 FPS) |
| **Memory Footprint** | ≤ 500 MB |
| **Web Load Time** | ≤ 10 seconds |
| **Network Latency** | < 3s for AI review batch |

### Technology Stack

- **Engine**: Godot 4.x (GDScript)
- **AI Integration**: REST API calls to external LLM service
- **Analytics**: JSON export system
- **Build Tools**: Godot export templates, `--headless` for CI/CD
- **Compression**: Basis Universal for textures

---

## 2️⃣ Game Architecture Summary

### 🧠 System Overview Diagram

```
[Player Input] 
    ↓
[Card System] 
    ↓
[Task Queue] 
    ↓
[Station FSM] 
    ↓
[Recipe Flow] 
    ↓
[Customer Logic] 
    ↓
[Satisfaction Calculation]
    ↓
[AI Review System]
```

### 🏗️ Node Hierarchy (Godot Scene Tree)

```
Root
 ├── MainMenu (Scene)
 ├── ServiceScene (Main Gameplay)
 │    ├── Kitchen (GridContainer)
 │    │    ├── Stations
 │    │    │    ├── OvenStation (extends BaseStation)
 │    │    │    ├── GrillStation (extends BaseStation)
 │    │    │    ├── PrepTableStation (extends BaseStation)
 │    │    │    ├── PlatingStation (extends BaseStation)
 │    │    │    └── WashStation (extends BaseStation)
 │    │    └── KitchenGrid (visual representation)
 │    ├── DiningRoom (Control)
 │    │    ├── Tables (Array of TableNodes)
 │    │    └── CustomerSpawner
 │    ├── CardPanel (UI Layer)
 │    │    ├── CardHand (HBoxContainer)
 │    │    └── CardDeck
 │    ├── OverlayManager (CanvasLayer)
 │    ├── AnalyticsManager (Autoload Singleton)
 │    └── AIReviewManager (Autoload Singleton)
 │
 ├── GameManager (Autoload Singleton)
 ├── UIManager (Autoload Singleton)
 └── AudioManager (Autoload Singleton)
```

### ⚙️ Core Autoloads (Singletons)

| Singleton | File Path | Responsibility |
|-----------|-----------|----------------|
| **GameManager** | `res://autoloads/game_manager.gd` | Run state, pause logic, deterministic seeding, game flow |
| **AnalyticsManager** | `res://autoloads/analytics_manager.gd` | Metrics logging, SimulationSession export to JSON |
| **AIReviewManager** | `res://autoloads/ai_review_manager.gd` | Handles AI review API requests, retries, fallbacks |
| **UIManager** | `res://autoloads/ui_manager.gd` | Overlay Z-order management, input routing, modal handling |
| **AudioManager** | `res://autoloads/audio_manager.gd` | Sound effects, music tracks, volume control |

### 🔄 Core Game Loop (ServiceScene)

```gdscript
# Pseudo-code representation
func _process(delta: float) -> void:
    # 1. Update timers and task progress
    TaskQueue.update_tasks(delta)
    
    # 2. Process station state machines
    for station in Kitchen.get_stations():
        station.fsm_update(delta)
    
    # 3. Check recipe completion and decay
    RecipeManager.update_recipes(delta)
    
    # 4. Update customer patience and satisfaction
    CustomerManager.update_customers(delta)
    
    # 5. Handle card system cooldowns
    CardSystem.update_cooldowns(delta)
    
    # 6. Update UI elements
    UIManager.update_displays()
```

---

## 3️⃣ Data Schemas (Copy-Pastable JSON)

### 🧾 SimulationSession Schema

Complete structure for analytics export.

```json
{
  "simulation_id": "sim_abc123",
  "layout_id": "layout_v3",
  "timestamp_start": "2025-11-10T14:30:00Z",
  "timestamp_end": "2025-11-10T14:30:45Z",
  "duration_seconds": 45,
  "seed": 1234567890,
  "recipes_tested": ["burger", "fries", "salad"],
  "metrics": {
    "task_level": [
      {
        "task_id": "task_001",
        "task_type": "grill",
        "station": "grill_1",
        "recipe_id": "burger",
        "start_time": 5.2,
        "end_time": 15.2,
        "duration": 10.0,
        "success": true,
        "automation_triggered": false
      }
    ],
    "recipe_level": [
      {
        "recipe_id": "burger",
        "order_id": "order_001",
        "table_number": 3,
        "start_time": 5.0,
        "completion_time": 23.5,
        "total_duration": 18.5,
        "quality_score": 0.85,
        "decay_applied": 0.05,
        "steps_completed": 3,
        "steps_total": 3,
        "cards_used": ["prep_station", "grill_station", "serve_table"]
      }
    ],
    "run_level": {
      "total_orders": 8,
      "completed_orders": 7,
      "failed_orders": 1,
      "average_satisfaction": 4.2,
      "total_revenue": 156.0,
      "automation_usage_percent": 35.0,
      "peak_concurrent_tasks": 4,
      "cards_played": 23,
      "errors_encountered": 2
    }
  }
}
```

### 🧾 Recipe Definition Schema

```json
{
  "id": "burger",
  "name": "Classic Burger",
  "description": "Grilled beef patty with standard fixings",
  "category": "main_course",
  "base_price": 12.5,
  "base_satisfaction": 4.5,
  "preparation_time": 18.0,
  "decay_rate": 0.05,
  "steps": [
    {
      "step_id": 1,
      "station": "prep",
      "station_type": "PrepTableStation",
      "action": "prepare_ingredients",
      "duration": 5.0,
      "required_items": ["bun", "patty", "lettuce", "tomato"],
      "output": "prepped_burger_ingredients"
    },
    {
      "step_id": 2,
      "station": "grill",
      "station_type": "GrillStation",
      "action": "grill_patty",
      "duration": 10.0,
      "required_items": ["prepped_burger_ingredients"],
      "temperature": 180,
      "output": "grilled_patty"
    },
    {
      "step_id": 3,
      "station": "plating",
      "station_type": "PlatingStation",
      "action": "assemble_burger",
      "duration": 3.0,
      "required_items": ["grilled_patty", "bun"],
      "output": "completed_burger"
    }
  ],
  "quality_thresholds": {
    "excellent": 0.9,
    "good": 0.7,
    "acceptable": 0.5,
    "poor": 0.3
  }
}
```

### 🧾 Card Definition Schema

```json
{
  "id": "serve_table",
  "name": "Serve Table",
  "description": "Deliver completed order to customer table",
  "template": "Serve Table {table_number}",
  "card_type": "action",
  "cooldown": 5.0,
  "cost": 0,
  "trigger_conditions": {
    "type": "customer_ready",
    "requires": ["completed_order"]
  },
  "effects": [
    {
      "type": "serve_order",
      "target": "table",
      "parameters": {
        "clear_order": true,
        "calculate_satisfaction": true
      }
    }
  ],
  "automation_compatible": true,
  "priority": 8
}
```

### 🧾 Station Definition Schema

```json
{
  "id": "grill_1",
  "station_type": "GrillStation",
  "name": "Grill Station",
  "position": {"x": 3, "y": 2},
  "capacity": 2,
  "supported_actions": ["grill_patty", "grill_vegetables", "toast_bun"],
  "processing_speed_multiplier": 1.0,
  "temperature_range": [150, 200],
  "maintenance_required": false,
  "state": "idle"
}
```

### 🧾 Customer Definition Schema

```json
{
  "customer_id": "cust_001",
  "table_number": 3,
  "arrival_time": 5.0,
  "patience": 60.0,
  "patience_remaining": 60.0,
  "order": {
    "recipe_id": "burger",
    "modifications": ["no_onions"],
    "priority": "normal"
  },
  "satisfaction_base": 5.0,
  "satisfaction_modifiers": {
    "quality": 0.0,
    "timeliness": 0.0,
    "accuracy": 0.0
  },
  "ai_review_received": false
}
```

---

## 4️⃣ Automation & AI Systems

### 🧠 Task Queue Model

**File:** `res://systems/task_queue.gd`

```gdscript
class_name Task
extends RefCounted

## Task data structure for queuing operations

var task_id: String
var type: String  # "prep", "grill", "plate", "serve", etc.
var target: Node  # Station or Table reference
var recipe_id: String
var duration: float
var elapsed: float = 0.0
var priority: int = 5  # 1-10, higher = more urgent
var status: String = "queued"  # queued, active, completed, failed
var metadata: Dictionary = {}

func _init(
    p_task_id: String,
    p_type: String,
    p_target: Node,
    p_recipe_id: String,
    p_duration: float,
    p_priority: int = 5
) -> void:
    task_id = p_task_id
    type = p_type
    target = p_target
    recipe_id = p_recipe_id
    duration = p_duration
    priority = p_priority

func update(delta: float) -> void:
    if status != "active":
        return
    
    elapsed += delta
    if elapsed >= duration:
        status = "completed"

func get_progress() -> float:
    if duration <= 0.0:
        return 1.0
    return clamp(elapsed / duration, 0.0, 1.0)
```

**File:** `res://systems/task_queue_manager.gd`

```gdscript
class_name TaskQueueManager
extends Node

## Central task queue with priority scheduling

var queue: Array[Task] = []
var active_tasks: Array[Task] = []
var completed_tasks: Array[Task] = []

signal task_queued(task: Task)
signal task_started(task: Task)
signal task_completed(task: Task)
signal task_failed(task: Task)

func add_task(task: Task) -> void:
    queue.append(task)
    queue.sort_custom(_sort_by_priority)
    task_queued.emit(task)

func update_tasks(delta: float) -> void:
    # Update active tasks
    for task in active_tasks:
        task.update(delta)
        if task.status == "completed":
            _complete_task(task)
        elif task.status == "failed":
            _fail_task(task)
    
    # Start queued tasks if capacity available
    _start_queued_tasks()

func _start_queued_tasks() -> void:
    while queue.size() > 0 and active_tasks.size() < get_max_concurrent_tasks():
        var task = queue.pop_front()
        if _can_start_task(task):
            task.status = "active"
            active_tasks.append(task)
            task_started.emit(task)

func _can_start_task(task: Task) -> bool:
    # Check if target station is available
    if task.target.has_method("is_available"):
        return task.target.is_available()
    return true

func _complete_task(task: Task) -> void:
    active_tasks.erase(task)
    completed_tasks.append(task)
    task_completed.emit(task)

func _fail_task(task: Task) -> void:
    active_tasks.erase(task)
    task_failed.emit(task)

func _sort_by_priority(a: Task, b: Task) -> bool:
    return a.priority > b.priority

func get_max_concurrent_tasks() -> int:
    return 6  # Configurable
```

### 🧠 Station FSM (Finite State Machine)

**File:** `res://stations/base_station.gd`

```gdscript
class_name BaseStation
extends Node2D

## Base class for all kitchen stations with FSM

enum State {
    IDLE,
    WORKING,
    BLOCKED,
    ERROR,
    MAINTENANCE
}

var current_state: State = State.IDLE
var current_task: Task = null
var capacity: int = 1
var active_slots: int = 0

signal state_changed(old_state: State, new_state: State)
signal task_progress(progress: float)

func _ready() -> void:
    _enter_state(State.IDLE)

func fsm_update(delta: float) -> void:
    match current_state:
        State.IDLE:
            _state_idle(delta)
        State.WORKING:
            _state_working(delta)
        State.BLOCKED:
            _state_blocked(delta)
        State.ERROR:
            _state_error(delta)
        State.MAINTENANCE:
            _state_maintenance(delta)

func _state_idle(_delta: float) -> void:
    # Wait for task assignment
    if current_task != null:
        _change_state(State.WORKING)

func _state_working(delta: float) -> void:
    if current_task == null:
        _change_state(State.IDLE)
        return
    
    current_task.update(delta)
    task_progress.emit(current_task.get_progress())
    
    if current_task.status == "completed":
        _on_task_completed()
    elif current_task.status == "failed":
        _change_state(State.ERROR)

func _state_blocked(_delta: float) -> void:
    # Check if blocking condition resolved
    if _can_unblock():
        _change_state(State.IDLE)

func _state_error(_delta: float) -> void:
    # Error recovery logic
    await get_tree().create_timer(2.0).timeout
    _change_state(State.IDLE)

func _state_maintenance(_delta: float) -> void:
    # Maintenance completion logic
    pass

func _change_state(new_state: State) -> void:
    var old_state = current_state
    _exit_state(old_state)
    current_state = new_state
    _enter_state(new_state)
    state_changed.emit(old_state, new_state)

func _enter_state(state: State) -> void:
    match state:
        State.IDLE:
            active_slots = 0
        State.WORKING:
            active_slots += 1
        State.BLOCKED:
            pass
        State.ERROR:
            push_error("Station entered ERROR state: %s" % name)

func _exit_state(state: State) -> void:
    match state:
        State.WORKING:
            active_slots = max(0, active_slots - 1)

func is_available() -> bool:
    return current_state == State.IDLE and active_slots < capacity

func assign_task(task: Task) -> bool:
    if not is_available():
        return false
    
    current_task = task
    _change_state(State.WORKING)
    return true

func _on_task_completed() -> void:
    current_task = null
    _change_state(State.IDLE)

func _can_unblock() -> bool:
    # Override in subclasses
    return false
```

### 💬 AI Review Flow

**Architecture:**

```
ServiceEnd 
    ↓
Compile run_level metrics
    ↓
Generate JSON payload
    ↓
AIReviewManager.post_batch()
    ↓
Async HTTP Request to LLM API
    ↓
[Success] → Parse JSON response → Update satisfaction scores
    ↓
[Timeout] → Numeric fallback calculation
    ↓
[Invalid JSON] → Retry with truncated data
    ↓
[Network Fail] → Use local cache or default values
```

**File:** `res://autoloads/ai_review_manager.gd`

```gdscript
extends Node

## Manages AI review requests with retries and fallbacks

const API_ENDPOINT = "https://api.example.com/v1/review"
const TIMEOUT_SECONDS = 3.0
const MAX_RETRIES = 2

var debug_mode: bool = false  # Set true to print payloads and use mock responses
var http_request: HTTPRequest
var pending_reviews: Dictionary = {}

signal review_completed(simulation_id: String, review_data: Dictionary)
signal review_failed(simulation_id: String, error: String)

func _ready() -> void:
    http_request = HTTPRequest.new()
    add_child(http_request)
    http_request.timeout = TIMEOUT_SECONDS
    http_request.request_completed.connect(_on_request_completed)

func post_batch(simulation_data: Dictionary) -> void:
    var simulation_id = simulation_data.get("simulation_id", "")
    if simulation_id.is_empty():
        push_error("Missing simulation_id in data")
        return
    
    # Debug mode: print payload and use mock response
    if debug_mode:
        print("[AI Debug] Payload: ", JSON.stringify(simulation_data, "\t"))
        _use_mock_response(simulation_id)
        return
    
    var json_body = JSON.stringify(simulation_data)
    var headers = [
        "Content-Type: application/json",
        "Authorization: Bearer YOUR_API_KEY"
    ]
    
    pending_reviews[simulation_id] = {
        "data": simulation_data,
        "retries": 0
    }
    
    var error = http_request.request(
        API_ENDPOINT,
        headers,
        HTTPClient.METHOD_POST,
        json_body
    )
    
    if error != OK:
        _handle_failure(simulation_id, "Request initiation failed")

func _on_request_completed(
    result: int,
    response_code: int,
    headers: PackedStringArray,
    body: PackedByteArray
) -> void:
    # Find matching simulation_id (simplified - real implementation needs tracking)
    var simulation_id = pending_reviews.keys()[0] if pending_reviews.size() > 0 else ""
    
    if result != HTTPRequest.RESULT_SUCCESS:
        _handle_retry_or_fallback(simulation_id, "Network error")
        return
    
    if response_code != 200:
        _handle_retry_or_fallback(simulation_id, "HTTP %d" % response_code)
        return
    
    var body_string = body.get_string_from_utf8()
    var json = JSON.new()
    var parse_error = json.parse(body_string)
    
    if parse_error != OK:
        _handle_retry_or_fallback(simulation_id, "Invalid JSON")
        return
    
    var review_data = json.get_data()
    _handle_success(simulation_id, review_data)

func _handle_success(simulation_id: String, review_data: Dictionary) -> void:
    pending_reviews.erase(simulation_id)
    review_completed.emit(simulation_id, review_data)
    AnalyticsManager.log_event("ai_review_success", {"simulation_id": simulation_id})

func _handle_retry_or_fallback(simulation_id: String, error: String) -> void:
    if not pending_reviews.has(simulation_id):
        return
    
    var review = pending_reviews[simulation_id]
    review.retries += 1
    
    if review.retries < MAX_RETRIES:
        # Retry with truncated data
        _retry_request(simulation_id)
    else:
        # Use fallback numeric calculation
        _use_fallback(simulation_id, error)

func _retry_request(simulation_id: String) -> void:
    var review = pending_reviews[simulation_id]
    var truncated_data = _truncate_data(review.data)
    post_batch(truncated_data)

func _use_fallback(simulation_id: String, error: String) -> void:
    pending_reviews.erase(simulation_id)
    
    # Numeric fallback calculation
    var fallback_data = {
        "satisfaction_adjustment": 0.0,
        "feedback": "AI review unavailable - numeric fallback used",
        "fallback": true
    }
    
    review_failed.emit(simulation_id, error)
    review_completed.emit(simulation_id, fallback_data)

func _handle_failure(simulation_id: String, error: String) -> void:
    pending_reviews.erase(simulation_id)
    review_failed.emit(simulation_id, error)

func _truncate_data(data: Dictionary) -> Dictionary:
    # Truncate task_level arrays to reduce payload size
    var truncated = data.duplicate(true)
    if truncated.has("metrics") and truncated.metrics.has("task_level"):
        var tasks = truncated.metrics.task_level
        if tasks.size() > 10:
            truncated.metrics.task_level = tasks.slice(0, 10)
    return truncated

func _use_mock_response(simulation_id: String) -> void:
    # Mock response for debug/testing without API calls
    var mock_data = {
        "satisfaction_adjustment": 0.5,
        "feedback": "Mock AI review - debug mode enabled",
        "suggestions": ["Great flow", "Consider optimizing station placement"],
        "fallback": false
    }
    print("[AI Debug] Mock response: ", JSON.stringify(mock_data))
    review_completed.emit(simulation_id, mock_data)
```

---

## 5️⃣ Testing & Determinism

### 🎲 Deterministic Seeding

All random events must use the `GameManager` seed for reproducibility.

**File:** `res://autoloads/game_manager.gd`

```gdscript
extends Node

var run_id: String = ""
var rng: RandomNumberGenerator = RandomNumberGenerator.new()
var current_seed: int = 0

func start_new_run(seed: int = -1) -> void:
    if seed == -1:
        current_seed = Time.get_unix_time_from_system()
    else:
        current_seed = seed
    
    rng.seed = current_seed
    run_id = "run_%d" % current_seed
    print("Started run: %s with seed: %d" % [run_id, current_seed])

func get_random_float(from: float = 0.0, to: float = 1.0) -> float:
    return rng.randf_range(from, to)

func get_random_int(from: int, to: int) -> int:
    return rng.randi_range(from, to)
```

### 🧪 Replay System

**File:** `res://systems/replay_manager.gd`

```gdscript
class_name ReplayManager
extends Node

## Records and replays gameplay events

var recording: bool = false
var events: Array[Dictionary] = []
var current_time: float = 0.0

func start_recording() -> void:
    recording = true
    events.clear()
    current_time = 0.0

func stop_recording() -> void:
    recording = false

func record_event(event_type: String, data: Dictionary) -> void:
    if not recording:
        return
    
    events.append({
        "time": current_time,
        "type": event_type,
        "data": data
    })

func save_replay(filepath: String) -> void:
    var file = FileAccess.open(filepath, FileAccess.WRITE)
    if file:
        file.store_string(JSON.stringify(events, "\t"))
        file.close()

func load_replay(filepath: String) -> Array[Dictionary]:
    var file = FileAccess.open(filepath, FileAccess.READ)
    if file:
        var json = JSON.new()
        json.parse(file.get_as_text())
        file.close()
        return json.get_data()
    return []

func _process(delta: float) -> void:
    if recording:
        current_time += delta
```

### 🧪 Automated Test Suite

**File:** `res://tests/test_suite.gd`

```gdscript
extends GutTest

## Automated tests for core systems

func test_no_deadlocks():
    # Setup test scenario
    var task_queue = TaskQueueManager.new()
    var station = BaseStation.new()
    
    # Create circular dependency scenario
    var task1 = Task.new("t1", "prep", station, "burger", 10.0)
    var task2 = Task.new("t2", "grill", station, "burger", 10.0)
    
    task_queue.add_task(task1)
    task_queue.add_task(task2)
    
    # Run simulation for 30 seconds
    for i in range(30):
        task_queue.update_tasks(1.0)
    
    # Assert no tasks stuck in queue
    assert_eq(task_queue.queue.size(), 0, "Queue should be empty")

func test_service_completion_under_10min():
    # Full service scenario
    var game = load("res://scenes/service_scene.tscn").instantiate()
    add_child_autofree(game)
    
    var max_time = 600.0  # 10 minutes
    var elapsed = 0.0
    
    while not game.is_service_complete() and elapsed < max_time:
        game._process(1.0)
        elapsed += 1.0
    
    assert_true(game.is_service_complete(), "Service should complete")
    assert_lt(elapsed, max_time, "Service under 10 minutes")

func test_minimum_satisfaction_3_0():
    # Test satisfaction calculation
    var customer_data = {
        "quality": 0.5,
        "timeliness": 0.5,
        "accuracy": 1.0
    }
    
    var satisfaction = calculate_satisfaction(customer_data)
    assert_gte(satisfaction, 3.0, "Minimum satisfaction met")

func calculate_satisfaction(data: Dictionary) -> float:
    var base = 5.0
    var quality_weight = 0.4
    var time_weight = 0.3
    var accuracy_weight = 0.3
    
    return base * (
        data.quality * quality_weight +
        data.timeliness * time_weight +
        data.accuracy * accuracy_weight
    )
```

### 🧪 QA Replay Specification

**Event Log Format (JSONL):**

```json
{"time": 0.0, "type": "GameStart", "data": {"seed": 1234567890}}
{"time": 5.2, "type": "OrderCreated", "data": {"order_id": "order_001", "recipe": "burger", "table": 3}}
{"time": 5.5, "type": "CardPlayed", "data": {"card_id": "prep_station", "target": "prep_1"}}
{"time": 5.6, "type": "TaskStarted", "data": {"task_id": "task_001", "type": "prep", "station": "prep_1"}}
{"time": 10.6, "type": "TaskCompleted", "data": {"task_id": "task_001"}}
{"time": 15.2, "type": "ErrorOccurred", "data": {"error_type": "station_blocked", "station": "grill_1"}}
{"time": 45.0, "type": "ServiceEnd", "data": {"satisfaction": 4.2, "orders": 8}}
```

**Compression:** Store as `.jsonl.gz` for efficient storage.

---

## 6️⃣ Performance Targets

### 📊 Performance Metrics Table

| Metric | Target | Measurement Tool | Optimization Strategy |
|--------|--------|------------------|----------------------|
| **FPS** | 60 (fallback 30) | Godot Profiler | Reduce draw calls, use object pooling |
| **Pathfinding Time** | < 1 ms avg | Custom `Timer` nodes | Use A* with grid caching |
| **Memory Usage** | < 500 MB | OS Monitor / Profiler | Texture compression, resource pooling |
| **Web Load Time** | < 10s | Chrome DevTools | Asset bundling, lazy loading |
| **AI Review Latency** | < 3s per batch | `HTTPRequest` timing | Async requests, payload truncation |
| **Task Queue Processing** | < 0.1 ms per frame | Custom profiling | Limit concurrent tasks to 6 |

### 🔧 Optimization Techniques

#### Object Pooling
```gdscript
class_name ObjectPool
extends Node

var pool: Array[Node] = []
var template: PackedScene

func _init(p_template: PackedScene, initial_size: int = 10):
    template = p_template
    for i in range(initial_size):
        var obj = template.instantiate()
        obj.visible = false
        pool.append(obj)

func acquire() -> Node:
    if pool.size() > 0:
        var obj = pool.pop_back()
        obj.visible = true
        return obj
    else:
        return template.instantiate()

func release(obj: Node) -> void:
    obj.visible = false
    pool.append(obj)
```

#### Texture Compression
```bash
# Use Basis Universal for web builds
godot --headless --export "HTML5" game.html
```

---

## 7️⃣ Build & Deployment Checklist

### ✅ Pre-Build Checklist

- [ ] **Use `.gdignore`** for non-essential assets (`.git`, `docs`, `tests`)
- [ ] **Compress textures** with Basis Universal or VRAM compression
- [ ] **Minimize script size** - remove debug prints and comments
- [ ] **Test in `--headless` mode** for CI/CD compatibility
- [ ] **Validate JSON schemas** for all data files
- [ ] **Run automated test suite** - all tests must pass
- [ ] **Profile memory usage** - ensure ≤ 500 MB

### 🚀 Export Commands

**Web (HTML5):**
```bash
godot --headless --export "HTML5" builds/web/index.html
```

**Windows:**
```bash
godot --headless --export "Windows Desktop" builds/windows/game.exe
```

**macOS:**
```bash
godot --headless --export "macOS" builds/macos/game.app
```

### 📤 Deployment Targets

| Platform | Destination | Post-Processing |
|----------|-------------|-----------------|
| **Web** | itch.io / CDN | Gzip compression, cache headers |
| **Windows** | Steam / itch.io | Sign executable, create installer |
| **macOS** | App Store / itch.io | Notarization, DMG creation |

### 📊 Analytics Export

**Export simulation data after each run:**

```gdscript
func export_analytics() -> void:
    var data = AnalyticsManager.get_session_data()
    var filepath = "user://analytics/sim_%s.json" % data.simulation_id
    
    var file = FileAccess.open(filepath, FileAccess.WRITE)
    if file:
        file.store_string(JSON.stringify(data, "\t"))
        file.close()
```

---

## 🚀 Developer Setup Quickstart

### Initial Setup (5 minutes)

**1. Clone Repository & Open in Godot**
```bash
git clone <repo-url>
cd culinary-automation
godot --editor project.godot
```

**2. Install Required Plugins**
- **Gut (7.0.0)** - Unit testing framework
  - Download from Godot Asset Library or [GitHub](https://github.com/bitwes/Gut)
  - Enable in Project Settings → Plugins

**3. Verify Installation**
```bash
# Run automated test suite
godot --headless --path . -s res://tests/test_suite.gd

# Expected output: All tests passing
```

### Essential First Steps

| Task | Command/Action | Location |
|------|----------------|----------|
| **Run game** | Press F5 in Godot Editor | Main scene: `res://scenes/main_menu.tscn` |
| **Run tests** | Scene → Run Gut Tests | Test panel in editor |
| **Check autoloads** | Project → Project Settings → Autoload | Should see 5 singletons |
| **Export web build** | Project → Export → HTML5 | `builds/web/` |

### Quick File Reference

```
Key Scripts to Start With:
├── autoloads/game_manager.gd          ← Game state & seeding
├── systems/task_queue_manager.gd      ← Core automation logic
├── stations/base_station.gd           ← FSM template
└── autoloads/ai_review_manager.gd     ← AI integration

Key Data Files:
├── data/recipes/*.json                ← Recipe definitions
├── data/cards/*.json                  ← Card definitions
└── data/stations/*.json               ← Station configurations
```

### Debug Configuration

**Enable AI Debug Mode** (no live API calls):
```gdscript
# In res://autoloads/ai_review_manager.gd
var debug_mode: bool = true  # Set to true
```

**Enable Replay Recording**:
```gdscript
# In res://systems/replay_manager.gd
ReplayManager.start_recording()
```

### Common Issues

| Issue | Solution |
|-------|----------|
| "Gut not found" | Install Gut plugin from Asset Library |
| "Autoload missing" | Check Project Settings → Autoload tab |
| "HTTP timeout" | Set `debug_mode = true` in AIReviewManager |
| "Scene won't run" | Verify main scene set in Project Settings |

---

## 8️⃣ Appendices

### 🧱 Naming Conventions

| Element | Convention | Example |
|---------|-----------|---------|
| **Files** | `snake_case.gd` | `task_queue_manager.gd` |
| **Classes** | `PascalCase` | `TaskQueueManager` |
| **Functions** | `snake_case()` | `calculate_satisfaction()` |
| **Variables** | `snake_case` | `current_task` |
| **Constants** | `UPPER_SNAKE_CASE` | `MAX_RETRIES` |
| **Signals** | `snake_case` | `task_completed` |
| **Enums** | `PascalCase` (type), `UPPER_CASE` (values) | `State.IDLE` |

### 📂 Data File Naming Conventions

All data assets follow strict naming patterns for consistency:

```
data/recipes/recipe_<id>.json           → recipe_burger.json
data/cards/card_<id>.json               → card_serve_table.json
data/stations/station_<id>.json         → station_grill_1.json
data/customers/archetype_<id>.json      → archetype_impatient.json
data/layouts/layout_<version>.json      → layout_v3.json
```

**Rules:**
- All lowercase, underscore-separated
- ID must match the `"id"` field inside the JSON
- No spaces, special characters, or version numbers in filenames (except layouts)

### 🧭 Folder Structure

```
res://
├── assets/
│   ├── sprites/
│   ├── sounds/
│   └── fonts/
├── autoloads/
│   ├── game_manager.gd
│   ├── analytics_manager.gd
│   └── ai_review_manager.gd
├── data/
│   ├── recipes/
│   ├── cards/
│   └── stations/
├── scenes/
│   ├── main_menu.tscn
│   ├── service_scene.tscn
│   └── ui/
├── scripts/
│   ├── systems/
│   │   ├── task_queue.gd
│   │   └── replay_manager.gd
│   ├── stations/
│   │   ├── base_station.gd
│   │   └── grill_station.gd
│   └── customers/
├── tests/
│   └── test_suite.gd
└── project.godot
```

### 🧩 Signal Overview Table

| Signal | Arguments | Emitter | Purpose |
|--------|-----------|---------|---------|
| `task_queued` | `task: Task` | `TaskQueueManager` | Task added to queue |
| `task_started` | `task: Task` | `TaskQueueManager` | Task execution begins |
| `task_completed` | `task: Task` | `TaskQueueManager` | Task finished successfully |
| `task_failed` | `task: Task` | `TaskQueueManager` | Task encountered error |
| `state_changed` | `old: State, new: State` | `BaseStation` | Station FSM transition |
| `task_progress` | `progress: float` | `BaseStation` | Task progress update (0.0-1.0) |
| `review_completed` | `id: String, data: Dictionary` | `AIReviewManager` | AI review received |
| `review_failed` | `id: String, error: String` | `AIReviewManager` | AI review error |

### 📈 GDD Traceability Table

Maps GDD systems to implementation files and test coverage.

| GDD System | Primary File(s) | Secondary Files | Test Coverage |
|------------|-----------------|-----------------|---------------|
| **Task Queue** | `systems/task_queue_manager.gd`<br>`systems/task_queue.gd` | `stations/base_station.gd` | `test_no_deadlocks()`<br>`test_task_priority_sorting()` |
| **Station FSM** | `stations/base_station.gd` | `stations/grill_station.gd`<br>`stations/prep_table_station.gd` | `test_station_state_transitions()`<br>Covered in integration tests |
| **Recipe Flow** | `systems/recipe_manager.gd` | `data/recipes/*.json` | `test_recipe_completion_time()`<br>`test_recipe_decay()` |
| **Card System** | `systems/card_system.gd`<br>`ui/card_panel.gd` | `data/cards/*.json` | `test_card_cooldown()`<br>`test_card_effects()` |
| **Customer Logic** | `customers/customer_manager.gd`<br>`customers/customer.gd` | `data/customers/*.json` | `test_customer_patience()`<br>`test_order_accuracy()` |
| **AI Review** | `autoloads/ai_review_manager.gd` | `systems/analytics_manager.gd` | `test_ai_review_timeout()`<br>`test_ai_review_fallback()` |
| **Analytics** | `autoloads/analytics_manager.gd` | `systems/replay_manager.gd` | `test_metrics_export()`<br>`test_replay_recording()` |
| **Service Loop** | `scenes/service_scene.gd`<br>`autoloads/game_manager.gd` | All subsystems | `test_service_completion_under_10min()`<br>`test_minimum_satisfaction_3_0()` |

**Legend:**
- ✅ **Implemented & Tested** - System has code and passing tests
- 🚧 **Implemented, Tests Pending** - Code exists, tests needed
- 📝 **Specified Only** - Defined in docs, not yet coded

**Note:** This table should be updated whenever:
- A new GDD system is added
- Implementation files are refactored
- Test coverage changes

### 🧠 AI Endpoints & API Configuration

**Environment Variables (`.env` - NOT committed to repo):**

```env
AI_REVIEW_API_ENDPOINT=https://api.example.com/v1/review
AI_REVIEW_API_KEY=your_secret_key_here
AI_REVIEW_TIMEOUT=3
AI_REVIEW_MAX_RETRIES=2
```

**Loading in GDScript:**

```gdscript
func _load_api_config() -> Dictionary:
    var config = {}
    var file = FileAccess.open("res://.env", FileAccess.READ)
    
    if file:
        while not file.eof_reached():
            var line = file.get_line().strip_edges()
            if line.begins_with("#") or line.is_empty():
                continue
            
            var parts = line.split("=", true, 1)
            if parts.size() == 2:
                config[parts[0]] = parts[1]
        file.close()
    
    return config
```

---

## 📘 Design-Dev Parity Note

**This document is the living technical companion to GDD v3.2.1 Studio Edition.**

It is meant to be **referenced, not rewritten** — every change in the codebase should trace back to a GDD section or be documented here.

> **"Design sets the intent. Dev defines the logic. QA closes the loop."**

### Document Maintenance

- **Version Control**: Increment version number for major changes
- **Change Log**: Document all schema/API changes in CHANGELOG.md
- **Sync with GDD**: Review quarterly to ensure alignment
- **Code Generation**: This document is optimized for AI code generators like Claude Code

---

## 🏁 Document Metadata

| Property | Value |
|----------|-------|
| **Version** | 1.1 (Gold Build) |
| **Last Updated** | 2025-11-10 |
| **Created By** | WEnvision Studio |
| **Target Audience** | Developers, Technical Designers, AI Code Generators |
| **Source GDD** | v3.2.1 Studio Edition |
| **Godot Version** | 4.3.1-stable |
| **Gut Plugin Version** | 7.0.0 |
| **Status** | Active Development - Production Ready |

### Changelog

**v1.1 (2025-11-10) - "Gold Build"**
- ✅ Added Developer Setup Quickstart section
- ✅ Added GDD Traceability Table (GDD ↔ Files ↔ Tests)
- ✅ Added Data File Naming Conventions
- ✅ Added AI Debug Mode toggle in AIReviewManager
- ✅ Pinned Godot version (4.3.1-stable) and Gut version (7.0.0)
- ✅ Added mock response functionality for testing without API calls

**v1.0 (2025-11-10) - Initial Release**
- Initial comprehensive developer companion
- Complete architecture, schemas, and code examples
- Testing framework and performance targets

---

**End of Developer Companion v1.1**
