/**
 * Equipment types and interfaces
 */

export type EquipmentType =
  | 'storage'
  | 'grill'
  | 'fryer'
  | 'prep'
  | 'plating'
  | 'sink'
  | 'fridge'
  | 'expo'
  | 'drink_station'
  | 'trash'

export type EquipmentAction =
  | 'GET'
  | 'CHOP'
  | 'GRILL'
  | 'TOAST'
  | 'FRY'
  | 'MIX'
  | 'PLATE'
  | 'CLEAN'
  | 'DISPENSE'

export interface EquipmentDefinition {
  id: string
  name: string
  type: EquipmentType
  size: [number, number] // [width, height] in grid cells
  sprite?: string
  supportedActions: EquipmentAction[]
  description?: string
  cost?: number
  requiredReputation?: number
}

export interface PlacedEquipment {
  id: string // unique instance id
  type: EquipmentType
  position: { x: number; y: number } // grid coordinates
  rotation: 0 | 90 | 180 | 270 // rotation in degrees
  size: [number, number] // [width, height] in grid cells (after rotation)
}

export interface EquipmentState {
  status: 'idle' | 'working' | 'complete' | 'blocked'
  progress?: number // 0-1 for working state
  currentTask?: string
}
