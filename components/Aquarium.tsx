import { AnimalType, AnimalState } from '@/types'
import { AnimalIcon } from './AnimalIcon'

interface AquariumProps {
  waterLevel: number
  animalType: AnimalType
}

export function Aquarium({ waterLevel, animalType }: AquariumProps) {
  const getAnimalState = (): AnimalState => {
    if (waterLevel === 0) return 'dying'
    if (waterLevel < 20) return 'sad'
    return 'happy'
  }

  const getAnimalPosition = () => {
    const state = getAnimalState()
    
    if (state === 'sad' || state === 'dying') {
      return { bottom: '10px' }
    }
    
    const maxHeight = waterLevel * 0.8
    const floatOffset = Math.sin(Date.now() / 1000) * 5
    const yPosition = Math.max(10, maxHeight - 20 + floatOffset)
    
    return { bottom: `${yPosition}px` }
  }

  const animalState = getAnimalState()
  const shouldAnimate = animalState === 'happy'

  return (
    <div className="relative w-80 h-96 mx-auto bg-gradient-to-b from-blue-100 to-blue-200 rounded-lg border-4 border-gray-300 overflow-hidden">
      <div 
        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-water-blue to-blue-300 transition-all duration-1000 ease-linear"
        style={{ height: `${waterLevel}%` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/20"></div>
      </div>
      
      <div 
        className={`absolute left-1/2 transform -translate-x-1/2 transition-all duration-1000 ${
          shouldAnimate ? 'animate-float' : ''
        }`}
        style={getAnimalPosition()}
      >
        <AnimalIcon 
          type={animalType} 
          state={animalState}
          size={80}
        />
      </div>
      
      <div className="absolute top-4 left-4 bg-white/80 rounded-lg px-3 py-1">
        <span className="text-sm font-medium text-water-blue">
          {Math.round(waterLevel)}%
        </span>
      </div>
    </div>
  )
}