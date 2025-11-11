import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import type { PlacedEquipment, EquipmentType } from '../types/equipment'

/**
 * Kitchen Store - Manages kitchen layout and equipment state
 */

interface KitchenState {
  // Layout
  equipment: PlacedEquipment[]
  selectedEquipmentId: string | null

  // Drag state
  isDragging: boolean
  draggedEquipmentType: EquipmentType | null
  previewPosition: { x: number; y: number } | null

  // Validation
  isValidPlacement: boolean

  // Actions
  addEquipment: (equipment: PlacedEquipment) => void
  removeEquipment: (id: string) => void
  updateEquipmentPosition: (id: string, position: { x: number; y: number }) => void
  rotateEquipment: (id: string) => void
  selectEquipment: (id: string | null) => void

  // Drag actions
  startDrag: (equipmentType: EquipmentType) => void
  updateDragPreview: (position: { x: number; y: number }, isValid: boolean) => void
  endDrag: () => void

  // Validation
  checkCollision: (position: { x: number; y: number }, size: [number, number], excludeId?: string) => boolean
  validateLayout: () => { valid: boolean; errors: string[] }

  // Persistence
  saveLayout: () => void
  loadLayout: () => void
  clearLayout: () => void
}

export const useKitchenStore = create<KitchenState>()(
  immer((set, get) => ({
    // Initial state
    equipment: [],
    selectedEquipmentId: null,
    isDragging: false,
    draggedEquipmentType: null,
    previewPosition: null,
    isValidPlacement: false,

    // Add equipment to kitchen
    addEquipment: (equipment) =>
      set((state) => {
        state.equipment.push(equipment)
      }),

    // Remove equipment by id
    removeEquipment: (id) =>
      set((state) => {
        state.equipment = state.equipment.filter((eq) => eq.id !== id)
        if (state.selectedEquipmentId === id) {
          state.selectedEquipmentId = null
        }
      }),

    // Update equipment position
    updateEquipmentPosition: (id, position) =>
      set((state) => {
        const equipment = state.equipment.find((eq) => eq.id === id)
        if (equipment) {
          equipment.position = position
        }
      }),

    // Rotate equipment 90 degrees clockwise
    rotateEquipment: (id) =>
      set((state) => {
        const equipment = state.equipment.find((eq) => eq.id === id)
        if (equipment) {
          equipment.rotation = ((equipment.rotation + 90) % 360) as 0 | 90 | 180 | 270
          // Swap width and height for 90/270 rotations
          if (equipment.rotation === 90 || equipment.rotation === 270) {
            equipment.size = [equipment.size[1], equipment.size[0]]
          }
        }
      }),

    // Select equipment
    selectEquipment: (id) =>
      set((state) => {
        state.selectedEquipmentId = id
      }),

    // Start dragging equipment from palette
    startDrag: (equipmentType) =>
      set((state) => {
        state.isDragging = true
        state.draggedEquipmentType = equipmentType
        state.previewPosition = null
        state.isValidPlacement = false
      }),

    // Update drag preview position
    updateDragPreview: (position, isValid) =>
      set((state) => {
        state.previewPosition = position
        state.isValidPlacement = isValid
      }),

    // End dragging
    endDrag: () =>
      set((state) => {
        state.isDragging = false
        state.draggedEquipmentType = null
        state.previewPosition = null
        state.isValidPlacement = false
      }),

    // Check collision with existing equipment
    checkCollision: (position, size, excludeId) => {
      const { equipment } = get()

      // Check if any equipment overlaps with the given position and size
      return equipment.some((eq) => {
        if (excludeId && eq.id === excludeId) return false

        const [w1, h1] = size
        const [w2, h2] = eq.size

        // Check rectangle overlap
        const overlap = !(
          position.x + w1 <= eq.position.x ||
          position.x >= eq.position.x + w2 ||
          position.y + h1 <= eq.position.y ||
          position.y >= eq.position.y + h2
        )

        return overlap
      })
    },

    // Validate entire layout
    validateLayout: () => {
      const { equipment } = get()
      const errors: string[] = []

      // Check for at least 1 storage
      const hasStorage = equipment.some((eq) => eq.type === 'storage')
      if (!hasStorage) {
        errors.push('Kitchen requires at least 1 storage unit')
      }

      // Check for at least 1 plating station
      const hasPlating = equipment.some((eq) => eq.type === 'plating')
      if (!hasPlating) {
        errors.push('Kitchen requires at least 1 plating station')
      }

      // Check for expo/pass station
      const hasExpo = equipment.some((eq) => eq.type === 'expo')
      if (!hasExpo) {
        errors.push('Kitchen requires an expo/pass station')
      }

      // TODO: Add pathfinding validation (ensure accessible paths)

      return {
        valid: errors.length === 0,
        errors,
      }
    },

    // Save layout to localStorage
    saveLayout: () => {
      const { equipment } = get()
      try {
        localStorage.setItem('kitchen_layout', JSON.stringify(equipment))
        console.log('Layout saved:', equipment.length, 'equipment')
      } catch (error) {
        console.error('Failed to save layout:', error)
      }
    },

    // Load layout from localStorage
    loadLayout: () => {
      try {
        const saved = localStorage.getItem('kitchen_layout')
        if (saved) {
          const equipment = JSON.parse(saved) as PlacedEquipment[]
          set((state) => {
            state.equipment = equipment
          })
          console.log('Layout loaded:', equipment.length, 'equipment')
        }
      } catch (error) {
        console.error('Failed to load layout:', error)
      }
    },

    // Clear layout
    clearLayout: () =>
      set((state) => {
        state.equipment = []
        state.selectedEquipmentId = null
      }),
  }))
)
