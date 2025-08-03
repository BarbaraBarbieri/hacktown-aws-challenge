'use client'

import { useState } from 'react'
import { Droplets, Shuffle } from 'lucide-react'
import { AnimalType } from '@/types'
import { useWaterLevel } from '@/hooks/useWaterLevel'
import { Aquarium } from '@/components/Aquarium'
import { CameraModal } from '@/components/CameraModal'
import { AnimalSelector } from '@/components/AnimalSelector'

export default function Home() {
  const { waterLevel, refillWater } = useWaterLevel()
  const [currentAnimal, setCurrentAnimal] = useState<AnimalType>('fish')
  const [showCamera, setShowCamera] = useState(false)
  const [showAnimalSelector, setShowAnimalSelector] = useState(false)

  const handleDrinkRegistered = () => {
    refillWater()
    setShowCamera(false)
  }

  return (
    <main className="min-h-screen bg-white p-4">
      <div className="max-w-md mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-water-blue mb-2">
            Hidrate-se
          </h1>
          <p className="text-gray-600">
            Mantenha seu amiguinho feliz bebendo água!
          </p>
        </header>

        <div className="mb-8">
          <Aquarium waterLevel={waterLevel} animalType={currentAnimal} />
        </div>

        <div className="space-y-4">
          <button
            onClick={() => setShowCamera(true)}
            className="w-full bg-water-blue text-white py-4 px-6 rounded-lg font-medium flex items-center justify-center gap-3 hover:bg-water-blue/90 transition-colors"
          >
            <Droplets size={24} />
            Registrar Bebida
          </button>

          <button
            onClick={() => setShowAnimalSelector(!showAnimalSelector)}
            className="w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium flex items-center justify-center gap-3 hover:bg-gray-200 transition-colors"
          >
            <Shuffle size={20} />
            Trocar Animal
          </button>
        </div>

        {showAnimalSelector && (
          <div className="mt-4 bg-gray-50 rounded-lg">
            <AnimalSelector
              currentAnimal={currentAnimal}
              onAnimalChange={(animal) => {
                setCurrentAnimal(animal)
                setShowAnimalSelector(false)
              }}
            />
          </div>
        )}

        <div className="mt-8 text-center text-sm text-gray-500">
          <p>O nível da água diminui em 2 horas</p>
          <p>Mantenha acima de 20% para seu amigo ficar feliz!</p>
        </div>
      </div>

      <CameraModal
        isOpen={showCamera}
        onClose={() => setShowCamera(false)}
        onSuccess={handleDrinkRegistered}
      />
    </main>
  )
}