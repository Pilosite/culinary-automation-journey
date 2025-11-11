import { useKitchenStore } from '../state/kitchenStore'
import stationsData from '../data/stations.json'
import type { EquipmentDefinition } from '../types/equipment'

/**
 * DesignUI - React sidebar with equipment palette
 */
export function DesignUI() {
  const {
    equipment,
    selectedEquipmentId,
    isDragging,
    startDrag,
    endDrag,
    saveLayout,
    loadLayout,
    clearLayout,
    validateLayout,
  } = useKitchenStore()

  const equipmentDefs = Object.values(stationsData) as EquipmentDefinition[]

  const handleDragStart = (equipmentType: string) => {
    startDrag(equipmentType as any)
  }

  const handleValidate = () => {
    const result = validateLayout()
    if (result.valid) {
      alert('Layout is valid! ✓')
    } else {
      alert('Layout errors:\n' + result.errors.join('\n'))
    }
  }

  const handleSave = () => {
    saveLayout()
    alert('Layout saved to localStorage!')
  }

  const handleLoad = () => {
    loadLayout()
    alert('Layout loaded from localStorage!')
  }

  const handleClear = () => {
    if (confirm('Clear entire layout?')) {
      clearLayout()
    }
  }

  return (
    <div className="absolute right-0 top-0 bottom-0 w-80 bg-black/90 backdrop-blur-sm border-l border-white/10 overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <h2 className="text-xl font-bold text-white">Equipment Palette</h2>
        <p className="text-sm text-gray-400 mt-1">
          Drag equipment onto the grid to place
        </p>
      </div>

      {/* Equipment Grid */}
      <div className="p-4 space-y-2">
        {equipmentDefs.map((def) => (
          <button
            key={def.id}
            className="w-full text-left p-3 rounded-lg border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all cursor-move"
            onMouseDown={() => handleDragStart(def.type)}
            onMouseUp={() => {
              if (isDragging) endDrag()
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">{def.name}</span>
              <span className="text-xs text-gray-400">
                {def.size[0]}×{def.size[1]}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">{def.description}</p>
            <div className="flex gap-1 mt-2">
              {def.supportedActions.map((action) => (
                <span
                  key={action}
                  className="px-2 py-0.5 bg-blue-500/20 text-blue-300 text-xs rounded"
                >
                  {action}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <div className="text-sm text-gray-300">
          <span className="font-semibold">Placed:</span> {equipment.length} equipment
        </div>
        {selectedEquipmentId && (
          <div className="text-sm text-status-info">
            <span className="font-semibold">Selected:</span> {selectedEquipmentId}
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <h3 className="text-sm font-semibold text-gray-300 mb-2">Layout Controls</h3>

        <button
          onClick={handleValidate}
          className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          Validate Layout
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
          >
            Save
          </button>
          <button
            onClick={handleLoad}
            className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors"
          >
            Load
          </button>
        </div>

        <button
          onClick={handleClear}
          className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
        >
          Clear All
        </button>
      </div>

      {/* Keyboard Shortcuts */}
      <div className="p-4 border-t border-white/10">
        <h3 className="text-sm font-semibold text-gray-300 mb-2">Shortcuts</h3>
        <div className="text-xs text-gray-400 space-y-1">
          <div>
            <span className="font-mono bg-white/10 px-1 rounded">R</span> Rotate selected
          </div>
          <div>
            <span className="font-mono bg-white/10 px-1 rounded">Delete</span> Remove selected
          </div>
          <div>
            <span className="font-mono bg-white/10 px-1 rounded">Middle Mouse</span> Pan camera
          </div>
          <div>
            <span className="font-mono bg-white/10 px-1 rounded">Scroll</span> Zoom
          </div>
        </div>
      </div>
    </div>
  )
}
