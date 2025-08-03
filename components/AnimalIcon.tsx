import { AnimalType, AnimalState } from '@/types'

interface AnimalIconProps {
  type: AnimalType
  state: AnimalState
  size?: number
}

export function AnimalIcon({ type, state, size = 60 }: AnimalIconProps) {
  const getAnimalEmoji = () => {
    const animals = {
      whale: '🐋',
      fish: '🐠',
      starfish: '⭐',
      crocodile: '🐊'
    }
    return animals[type]
  }

  const getEyes = () => {
    switch (state) {
      case 'happy':
        return ':)'
      case 'sad':
        return ':('
      case 'dying':
        return 'X('
      default:
        return '👀'
    }
  }

  return (
    <div className="relative flex items-center justify-center">
      <div 
        className="relative"
        style={{ fontSize: `${size}px` }}
      >
        {getAnimalEmoji()}
        <div 
          className="absolute top-0 left-1/2 transform -translate-x-1/2"
          style={{ fontSize: `${size * 0.3}px` }}
        >
          {getEyes()}
        </div>
      </div>
    </div>
  )
}