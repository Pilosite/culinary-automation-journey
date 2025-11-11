import Phaser from 'phaser'
import { GridSystem } from '../systems/GridSystem'
import { Station } from '../entities/Station'
import { useKitchenStore } from '../../state/kitchenStore'
import stationsData from '../../data/stations.json'
import type { EquipmentDefinition, PlacedEquipment } from '../../types/equipment'

/**
 * DesignScene - Kitchen and dining room layout design
 */
export class DesignScene extends Phaser.Scene {
  private gridSystem!: GridSystem
  private stations: Map<string, Station> = new Map()
  private equipmentDefinitions: Map<string, EquipmentDefinition> = new Map()

  // Camera controls
  private dragStart: { x: number; y: number } | null = null
  private isDraggingCamera: boolean = false

  constructor() {
    super({ key: 'DesignScene' })
  }

  preload() {
    console.log('DesignScene: preload')
    // TODO: Load station sprites
  }

  create() {
    console.log('DesignScene: create')

    // Set background
    this.cameras.main.setBackgroundColor('#1a1a1a')

    // Load equipment definitions
    this.loadEquipmentDefinitions()

    // Create grid system
    this.gridSystem = new GridSystem(this)

    // Center camera on grid
    const gridDims = this.gridSystem.getDimensions()
    this.cameras.main.centerOn(gridDims.width / 2, gridDims.height / 2)

    // Setup camera controls (zoom, pan)
    this.setupCameraControls()

    // Setup input handlers
    this.setupInputHandlers()

    // Load saved layout
    this.loadLayoutFromStore()

    // Subscribe to store changes
    this.setupStoreSync()

    // Add instructions text
    this.add.text(20, gridDims.height + 20, 'Controls: R = Rotate | Delete = Remove | Middle Mouse = Pan | Scroll = Zoom', {
      fontSize: '14px',
      color: '#888888',
      fontFamily: 'Arial',
    }).setScrollFactor(0).setDepth(100)
  }

  private loadEquipmentDefinitions() {
    Object.values(stationsData).forEach((def) => {
      this.equipmentDefinitions.set(def.id, def as EquipmentDefinition)
    })
    console.log('Loaded', this.equipmentDefinitions.size, 'equipment definitions')
  }

  private setupCameraControls() {
    const camera = this.cameras.main

    // Zoom with mouse wheel
    this.input.on('wheel', (pointer: Phaser.Input.Pointer, _gameObjects: any, _deltaX: number, deltaY: number) => {
      const zoomAmount = deltaY > 0 ? -0.1 : 0.1
      const newZoom = Phaser.Math.Clamp(camera.zoom + zoomAmount, 0.5, 2)
      camera.setZoom(newZoom)
    })

    // Pan with middle mouse button
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (pointer.middleButtonDown()) {
        this.dragStart = { x: pointer.x, y: pointer.y }
        this.isDraggingCamera = true
      }
    })

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (this.isDraggingCamera && this.dragStart && pointer.middleButtonDown()) {
        const deltaX = (pointer.x - this.dragStart.x) / camera.zoom
        const deltaY = (pointer.y - this.dragStart.y) / camera.zoom
        camera.scrollX -= deltaX
        camera.scrollY -= deltaY
        this.dragStart = { x: pointer.x, y: pointer.y }
      }
    })

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (!pointer.middleButtonDown()) {
        this.isDraggingCamera = false
        this.dragStart = null
      }
    })
  }

  private setupInputHandlers() {
    // Grid hover effect
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (this.isDraggingCamera) return

      const worldX = pointer.worldX
      const worldY = pointer.worldY

      const gridPos = this.gridSystem.worldToGrid(worldX, worldY)

      // Only highlight if in grid bounds
      if (this.gridSystem.isValidCell(gridPos.x, gridPos.y)) {
        // Check if we're dragging from palette (will be handled by store)
        const store = useKitchenStore.getState()
        if (store.isDragging && store.draggedEquipmentType) {
          const def = this.equipmentDefinitions.get(store.draggedEquipmentType)
          if (def) {
            const cells = this.getCellsForEquipment(gridPos, def.size)
            const isValid = this.checkPlacementValid(gridPos, def.size)
            this.gridSystem.highlightCells(cells, isValid ? 'valid' : 'invalid')
            store.updateDragPreview(gridPos, isValid)
          }
        } else {
          this.gridSystem.highlightCell(gridPos.x, gridPos.y, 'hover')
        }
      } else {
        this.gridSystem.clearHighlight()
      }
    })

    // Place equipment on click
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (pointer.leftButtonDown() && !this.isDraggingCamera) {
        const worldX = pointer.worldX
        const worldY = pointer.worldY
        const gridPos = this.gridSystem.worldToGrid(worldX, worldY)

        const store = useKitchenStore.getState()

        // If dragging from palette, place equipment
        if (store.isDragging && store.draggedEquipmentType) {
          const def = this.equipmentDefinitions.get(store.draggedEquipmentType)
          if (def && this.checkPlacementValid(gridPos, def.size)) {
            this.placeEquipment(def, gridPos)
            store.endDrag()
          }
        } else {
          // Check if clicking on existing equipment
          const clickedStation = this.getStationAtPosition(gridPos)
          if (clickedStation) {
            store.selectEquipment(clickedStation.equipmentId)
          } else {
            store.selectEquipment(null)
          }
        }
      }
    })

    // Keyboard controls
    this.input.keyboard?.on('keydown-R', () => {
      const store = useKitchenStore.getState()
      if (store.selectedEquipmentId) {
        store.rotateEquipment(store.selectedEquipmentId)
      }
    })

    this.input.keyboard?.on('keydown-DELETE', () => {
      const store = useKitchenStore.getState()
      if (store.selectedEquipmentId) {
        store.removeEquipment(store.selectedEquipmentId)
      }
    })
  }

  private getCellsForEquipment(
    position: { x: number; y: number },
    size: [number, number]
  ): { x: number; y: number }[] {
    const cells: { x: number; y: number }[] = []
    for (let dx = 0; dx < size[0]; dx++) {
      for (let dy = 0; dy < size[1]; dy++) {
        cells.push({ x: position.x + dx, y: position.y + dy })
      }
    }
    return cells
  }

  private checkPlacementValid(position: { x: number; y: number }, size: [number, number]): boolean {
    // Check all cells are within grid
    for (let dx = 0; dx < size[0]; dx++) {
      for (let dy = 0; dy < size[1]; dy++) {
        const cellX = position.x + dx
        const cellY = position.y + dy
        if (!this.gridSystem.isValidCell(cellX, cellY)) {
          return false
        }
      }
    }

    // Check for collisions with existing equipment
    const store = useKitchenStore.getState()
    return !store.checkCollision(position, size)
  }

  private placeEquipment(def: EquipmentDefinition, position: { x: number; y: number }) {
    const store = useKitchenStore.getState()

    const equipment: PlacedEquipment = {
      id: `${def.type}_${Date.now()}_${Math.random()}`,
      type: def.type,
      position,
      rotation: 0,
      size: def.size,
    }

    store.addEquipment(equipment)
    console.log('Placed equipment:', equipment)
  }

  private getStationAtPosition(gridPos: { x: number; y: number }): Station | null {
    for (const station of this.stations.values()) {
      const [width, height] = station.gridSize
      const inBounds =
        gridPos.x >= station.gridPosition.x &&
        gridPos.x < station.gridPosition.x + width &&
        gridPos.y >= station.gridPosition.y &&
        gridPos.y < station.gridPosition.y + height

      if (inBounds) return station
    }
    return null
  }

  private loadLayoutFromStore() {
    const store = useKitchenStore.getState()
    store.loadLayout()

    // Render all equipment from store
    store.equipment.forEach((equipment) => {
      this.addStationVisual(equipment)
    })
  }

  private setupStoreSync() {
    // Subscribe to equipment changes
    useKitchenStore.subscribe((state, prevState) => {
      // Equipment added
      state.equipment.forEach((equipment) => {
        if (!this.stations.has(equipment.id)) {
          this.addStationVisual(equipment)
        }
      })

      // Equipment removed
      prevState.equipment.forEach((equipment) => {
        if (!state.equipment.find((eq) => eq.id === equipment.id)) {
          this.removeStationVisual(equipment.id)
        }
      })

      // Equipment updated (position, rotation)
      state.equipment.forEach((equipment) => {
        const station = this.stations.get(equipment.id)
        if (station) {
          station.updateGridPosition(
            equipment.position.x,
            equipment.position.y,
            this.gridSystem.cellSize
          )
        }
      })

      // Selection changed
      if (state.selectedEquipmentId !== prevState.selectedEquipmentId) {
        this.stations.forEach((station) => {
          station.setSelected(station.equipmentId === state.selectedEquipmentId)
        })
      }
    })
  }

  private addStationVisual(equipment: PlacedEquipment) {
    const station = new Station(this, equipment, this.gridSystem.cellSize)
    this.stations.set(equipment.id, station)

    // Setup hover effect
    station.on('pointerover', () => station.setHover(true))
    station.on('pointerout', () => station.setHover(false))
  }

  private removeStationVisual(equipmentId: string) {
    const station = this.stations.get(equipmentId)
    if (station) {
      station.destroy()
      this.stations.delete(equipmentId)
    }
  }

  update() {
    // Main game loop
  }
}
