import { AnimalType } from '@/types'
import { AnimalIcon } from './AnimalIcon'

interface AnimalSelectorProps {
  currentAnimal: AnimalType
  onAnimalChange: (animal: AnimalType) => void
}

const animals: AnimalType[] = ['whale', 'fish', 'starfish', 'crocodile']

export function AnimalSelector({ currentAnimal, onAnimalChange }: AnimalSelectorProps) {
  return (
    <div className="flex justify-center gap-4 p-4">
      {animals.map((animal) => (
        <button
          key={animal}
          onClick={() => onAnimalChange(animal)}
          className={`p-3 rounded-lg border-2 transition-all ${
            currentAnimal === animal
              ? 'border-water-blue bg-water-blue/10'
              : 'border-gray-200 hover:border-water-blue/50'
          }`}
        >
          <AnimalIcon type={animal} state="happy" size={40} />
        </button>
      ))}
    </div>
  )
}