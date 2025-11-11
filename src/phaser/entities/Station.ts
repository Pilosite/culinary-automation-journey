import Phaser from 'phaser'
import type { EquipmentType, PlacedEquipment } from '../../types/equipment'

/**
 * Station - Visual representation of equipment in Phaser
 */
export class Station extends Phaser.GameObjects.Container {
  public equipmentId: string
  public equipmentType: EquipmentType
  public gridPosition: { x: number; y: number }
  public gridSize: [number, number]
  public rotation: number

  private background: Phaser.GameObjects.Rectangle
  private label: Phaser.GameObjects.Text
  private isSelected: boolean = false

  constructor(
    scene: Phaser.Scene,
    equipment: PlacedEquipment,
    cellSize: number
  ) {
    // Calculate world position
    const worldX = equipment.position.x * cellSize
    const worldY = equipment.position.y * cellSize

    super(scene, worldX, worldY)

    this.equipmentId = equipment.id
    this.equipmentType = equipment.type
    this.gridPosition = equipment.position
    this.gridSize = equipment.size
    this.rotation = equipment.rotation

    // Create visual representation
    const width = equipment.size[0] * cellSize
    const height = equipment.size[1] * cellSize

    // Background (colored rectangle for now, will be sprite later)
    this.background = scene.add.rectangle(
      width / 2,
      height / 2,
      width - 8,
      height - 8,
      this.getColorForType(equipment.type),
      0.8
    )
    this.add(this.background)

    // Label
    this.label = scene.add.text(
      width / 2,
      height / 2,
      this.getShortName(equipment.type),
      {
        fontSize: '12px',
        color: '#ffffff',
        fontFamily: 'Arial',
        align: 'center',
      }
    )
    this.label.setOrigin(0.5)
    this.add(this.label)

    // Make interactive
    this.setSize(width, height)
    this.setInteractive(
      new Phaser.Geom.Rectangle(0, 0, width, height),
      Phaser.Geom.Rectangle.Contains
    )

    // Add to scene
    scene.add.existing(this)
    this.setDepth(10)
  }

  /**
   * Get color for equipment type
   */
  private getColorForType(type: EquipmentType): number {
    const colors: Record<EquipmentType, number> = {
      storage: 0x8b7355,     // Brown
      grill: 0xe74c3c,       // Red
      fryer: 0xf39c12,       // Orange
      prep: 0x3498db,        // Blue
      plating: 0x9b59b6,     // Purple
      sink: 0x1abc9c,        // Teal
      fridge: 0x95a5a6,      // Gray
      expo: 0xe67e22,        // Dark orange
      drink_station: 0x16a085, // Dark teal
      trash: 0x7f8c8d,       // Dark gray
    }
    return colors[type] || 0xffffff
  }

  /**
   * Get short name for label
   */
  private getShortName(type: EquipmentType): string {
    const names: Record<EquipmentType, string> = {
      storage: 'Storage',
      grill: 'Grill',
      fryer: 'Fryer',
      prep: 'Prep',
      plating: 'Plating',
      sink: 'Sink',
      fridge: 'Fridge',
      expo: 'Expo',
      drink_station: 'Drinks',
      trash: 'Trash',
    }
    return names[type] || type
  }

  /**
   * Set selected state (visual feedback)
   */
  setSelected(selected: boolean) {
    this.isSelected = selected
    if (selected) {
      this.background.setStrokeStyle(3, 0xffffff, 1)
    } else {
      this.background.setStrokeStyle(0)
    }
  }

  /**
   * Update position based on grid coordinates
   */
  updateGridPosition(gridX: number, gridY: number, cellSize: number) {
    this.gridPosition = { x: gridX, y: gridY }
    this.setPosition(gridX * cellSize, gridY * cellSize)
  }

  /**
   * Show hover effect
   */
  setHover(hover: boolean) {
    if (hover && !this.isSelected) {
      this.background.setAlpha(1)
    } else if (!this.isSelected) {
      this.background.setAlpha(0.8)
    }
  }
}
