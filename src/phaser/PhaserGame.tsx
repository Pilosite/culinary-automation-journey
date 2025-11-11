import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import { DesignScene } from './scenes/DesignScene'

interface PhaserGameProps {
  onGameReady?: (game: Phaser.Game) => void
}

/**
 * PhaserGame Component
 * Wrapper for Phaser game instance integrated with React
 */
export function PhaserGame({ onGameReady }: PhaserGameProps) {
  const gameRef = useRef<Phaser.Game | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Phaser game configuration
    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      parent: containerRef.current,
      width: 1280,
      height: 720,
      backgroundColor: '#000000',
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { x: 0, y: 0 }, // Top-down game, no gravity
          debug: false, // Set to true for development
        },
      },
      scene: [DesignScene],
      render: {
        pixelArt: true, // Crisp pixel rendering for RimWorld-style sprites
        antialias: false,
      },
    }

    // Create game instance
    gameRef.current = new Phaser.Game(config)

    // Notify parent component when game is ready
    if (onGameReady) {
      onGameReady(gameRef.current)
    }

    console.log('Phaser game initialized')

    // Cleanup on unmount
    return () => {
      if (gameRef.current) {
        console.log('Destroying Phaser game')
        gameRef.current.destroy(true)
        gameRef.current = null
      }
    }
  }, [onGameReady])

  return <div ref={containerRef} className="phaser-container" />
}
