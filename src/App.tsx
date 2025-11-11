import { useState } from 'react'
import { PhaserGame } from './phaser/PhaserGame'
import { DesignUI } from './ui/DesignUI'
import type Phaser from 'phaser'

/**
 * Main App Component
 * Integrates Phaser canvas with React UI overlay
 */
function App() {
  const [game, setGame] = useState<Phaser.Game | null>(null)

  const handleGameReady = (gameInstance: Phaser.Game) => {
    setGame(gameInstance)
    console.log('Game ready in React:', gameInstance)
  }

  return (
    <div className="relative w-full h-full">
      {/* Phaser Canvas */}
      <PhaserGame onGameReady={handleGameReady} />

      {/* React UI Overlay */}
      <div className="ui-overlay">
        {/* Top HUD */}
        <div className="absolute top-4 left-4 flex items-start">
          <div className="bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10">
            <h1 className="text-xl font-bold text-white">Culinary Automation</h1>
            <p className="text-sm text-gray-400">Feature 1: Kitchen Layout Design</p>
          </div>
        </div>

        {/* Design UI Sidebar */}
        <DesignUI />
      </div>
    </div>
  )
}

export default App
