import { useState } from 'react'
import { PhaserGame } from './phaser/PhaserGame'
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
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <div className="bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10">
            <h1 className="text-xl font-bold text-white">Culinary Automation</h1>
            <p className="text-sm text-gray-400">Phase 0: Foundation</p>
          </div>

          <div className="bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10">
            <p className="text-sm text-status-good">
              ✓ Phaser {game ? 'Ready' : 'Loading...'}
            </p>
            <p className="text-sm text-status-good">✓ React Overlay</p>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <div className="bg-black/80 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/10">
            <p className="text-sm text-gray-300 text-center">
              Phaser 3 + React + TypeScript + Zustand
            </p>
            <p className="text-xs text-gray-500 text-center mt-1">
              RimWorld-style unified view • Automation + Cards • AI Reviews
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
