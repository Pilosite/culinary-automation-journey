import Phaser from 'phaser'

/**
 * GridSystem - Manages grid rendering and cell highlighting
 *
 * Grid specs:
 * - 15×12 cells (180 total)
 * - 1m × 1m per cell
 * - Kitchen zone: ~6×8 (left)
 * - Dining zone: ~9×12 (right)
 */
export class GridSystem {
  private scene: Phaser.Scene
  private graphics: Phaser.GameObjects.Graphics
  private highlightGraphics: Phaser.GameObjects.Graphics

  // Grid configuration
  public readonly cellSize = 64 // pixels per meter
  public readonly gridWidth = 15
  public readonly gridHeight = 12
  public readonly kitchenWidth = 6

  // Colors
  private readonly colors = {
    kitchenGrid: 0x404040,
    diningGrid: 0x4a4a4a,
    kitchenBg: 0x2a2a2a,
    diningBg: 0x3a3a3a,
    hover: 0x60a5fa,
    valid: 0x4ade80,
    invalid: 0xef4444,
  }

  // Current highlighted cell
  private hoveredCell: { x: number; y: number } | null = null
  private highlightMode: 'valid' | 'invalid' | 'hover' = 'hover'

  constructor(scene: Phaser.Scene) {
    this.scene = scene
    this.graphics = scene.add.graphics()
    this.highlightGraphics = scene.add.graphics()

    // Set layer depths
    this.graphics.setDepth(0)
    this.highlightGraphics.setDepth(1)

    this.renderGrid()
  }

  /**
   * Render the base grid (background + lines)
   */
  private renderGrid() {
    this.graphics.clear()

    const totalWidth = this.gridWidth * this.cellSize
    const totalHeight = this.gridHeight * this.cellSize

    // Background - Kitchen zone (left)
    this.graphics.fillStyle(this.colors.kitchenBg, 1)
    this.graphics.fillRect(0, 0, this.kitchenWidth * this.cellSize, totalHeight)

    // Background - Dining zone (right)
    this.graphics.fillStyle(this.colors.diningBg, 1)
    this.graphics.fillRect(
      this.kitchenWidth * this.cellSize,
      0,
      (this.gridWidth - this.kitchenWidth) * this.cellSize,
      totalHeight
    )

    // Grid lines - Kitchen
    this.graphics.lineStyle(1, this.colors.kitchenGrid, 0.5)
    for (let x = 0; x <= this.kitchenWidth; x++) {
      this.graphics.lineBetween(
        x * this.cellSize,
        0,
        x * this.cellSize,
        totalHeight
      )
    }
    for (let y = 0; y <= this.gridHeight; y++) {
      this.graphics.lineBetween(
        0,
        y * this.cellSize,
        this.kitchenWidth * this.cellSize,
        y * this.cellSize
      )
    }

    // Grid lines - Dining
    this.graphics.lineStyle(1, this.colors.diningGrid, 0.5)
    for (let x = this.kitchenWidth; x <= this.gridWidth; x++) {
      this.graphics.lineBetween(
        x * this.cellSize,
        0,
        x * this.cellSize,
        totalHeight
      )
    }
    for (let y = 0; y <= this.gridHeight; y++) {
      this.graphics.lineBetween(
        this.kitchenWidth * this.cellSize,
        y * this.cellSize,
        totalWidth,
        y * this.cellSize
      )
    }

    // Zone labels
    this.scene.add.text(
      (this.kitchenWidth * this.cellSize) / 2,
      20,
      'KITCHEN',
      {
        fontSize: '16px',
        color: '#888888',
        fontFamily: 'Arial',
      }
    ).setOrigin(0.5).setDepth(2)

    this.scene.add.text(
      this.kitchenWidth * this.cellSize + ((this.gridWidth - this.kitchenWidth) * this.cellSize) / 2,
      20,
      'DINING ROOM',
      {
        fontSize: '16px',
        color: '#888888',
        fontFamily: 'Arial',
      }
    ).setOrigin(0.5).setDepth(2)
  }

  /**
   * Convert world coordinates to grid coordinates
   */
  worldToGrid(worldX: number, worldY: number): { x: number; y: number } {
    return {
      x: Math.floor(worldX / this.cellSize),
      y: Math.floor(worldY / this.cellSize),
    }
  }

  /**
   * Convert grid coordinates to world coordinates (top-left of cell)
   */
  gridToWorld(gridX: number, gridY: number): { x: number; y: number } {
    return {
      x: gridX * this.cellSize,
      y: gridY * this.cellSize,
    }
  }

  /**
   * Get center of a cell in world coordinates
   */
  getCellCenter(gridX: number, gridY: number): { x: number; y: number } {
    return {
      x: gridX * this.cellSize + this.cellSize / 2,
      y: gridY * this.cellSize + this.cellSize / 2,
    }
  }

  /**
   * Check if grid coordinates are valid
   */
  isValidCell(gridX: number, gridY: number): boolean {
    return gridX >= 0 && gridX < this.gridWidth && gridY >= 0 && gridY < this.gridHeight
  }

  /**
   * Check if cell is in kitchen zone
   */
  isKitchenZone(gridX: number, gridY: number): boolean {
    return gridX < this.kitchenWidth
  }

  /**
   * Highlight a cell (called on hover or placement preview)
   */
  highlightCell(
    gridX: number,
    gridY: number,
    mode: 'valid' | 'invalid' | 'hover' = 'hover'
  ) {
    if (!this.isValidCell(gridX, gridY)) return

    this.hoveredCell = { x: gridX, y: gridY }
    this.highlightMode = mode
    this.updateHighlight()
  }

  /**
   * Highlight multiple cells (for multi-cell equipment)
   */
  highlightCells(
    cells: { x: number; y: number }[],
    mode: 'valid' | 'invalid' | 'hover' = 'hover'
  ) {
    this.clearHighlight()
    this.highlightGraphics.clear()

    const color = mode === 'valid'
      ? this.colors.valid
      : mode === 'invalid'
      ? this.colors.invalid
      : this.colors.hover

    this.highlightGraphics.lineStyle(3, color, 1)
    this.highlightGraphics.fillStyle(color, 0.2)

    cells.forEach(cell => {
      if (!this.isValidCell(cell.x, cell.y)) return

      const world = this.gridToWorld(cell.x, cell.y)
      this.highlightGraphics.fillRect(
        world.x + 2,
        world.y + 2,
        this.cellSize - 4,
        this.cellSize - 4
      )
      this.highlightGraphics.strokeRect(
        world.x + 2,
        world.y + 2,
        this.cellSize - 4,
        this.cellSize - 4
      )
    })
  }

  /**
   * Update single cell highlight
   */
  private updateHighlight() {
    this.highlightGraphics.clear()

    if (!this.hoveredCell) return

    const color = this.highlightMode === 'valid'
      ? this.colors.valid
      : this.highlightMode === 'invalid'
      ? this.colors.invalid
      : this.colors.hover

    const world = this.gridToWorld(this.hoveredCell.x, this.hoveredCell.y)

    this.highlightGraphics.lineStyle(3, color, 1)
    this.highlightGraphics.fillStyle(color, 0.2)
    this.highlightGraphics.fillRect(
      world.x + 2,
      world.y + 2,
      this.cellSize - 4,
      this.cellSize - 4
    )
    this.highlightGraphics.strokeRect(
      world.x + 2,
      world.y + 2,
      this.cellSize - 4,
      this.cellSize - 4
    )
  }

  /**
   * Clear cell highlight
   */
  clearHighlight() {
    this.hoveredCell = null
    this.highlightGraphics.clear()
  }

  /**
   * Get total grid dimensions in pixels
   */
  getDimensions(): { width: number; height: number } {
    return {
      width: this.gridWidth * this.cellSize,
      height: this.gridHeight * this.cellSize,
    }
  }

  /**
   * Clean up
   */
  destroy() {
    this.graphics.destroy()
    this.highlightGraphics.destroy()
  }
}
