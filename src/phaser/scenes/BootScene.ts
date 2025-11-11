import Phaser from 'phaser'

/**
 * BootScene - Initial scene with black canvas
 * Phase 0: Foundation
 */
export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' })
  }

  preload() {
    // TODO: Load initial assets
    console.log('BootScene: preload')
  }

  create() {
    console.log('BootScene: create')

    // Set black background
    this.cameras.main.setBackgroundColor('#000000')

    // Add simple text to verify scene is working
    const centerX = this.cameras.main.centerX
    const centerY = this.cameras.main.centerY

    const title = this.add.text(centerX, centerY - 50, 'Culinary Automation', {
      fontSize: '48px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif',
    })
    title.setOrigin(0.5)

    const subtitle = this.add.text(
      centerX,
      centerY + 20,
      'Where precision meets pressure',
      {
        fontSize: '24px',
        color: '#888888',
        fontFamily: 'Arial, sans-serif',
      }
    )
    subtitle.setOrigin(0.5)

    const info = this.add.text(centerX, centerY + 80, 'Phase 0: Foundation ✓', {
      fontSize: '18px',
      color: '#4ade80',
      fontFamily: 'Arial, sans-serif',
    })
    info.setOrigin(0.5)

    // Add pulsing effect to info text
    this.tweens.add({
      targets: info,
      alpha: 0.3,
      duration: 1000,
      yoyo: true,
      repeat: -1,
    })
  }

  update() {
    // Main game loop
  }
}
