export type AnimalType = 'whale' | 'fish' | 'starfish' | 'crocodile'

export type AnimalState = 'happy' | 'sad' | 'dying'

export interface Animal {
  type: AnimalType
  state: AnimalState
  position: { x: number; y: number }
}

export interface WaterLevel {
  percentage: number
  lastUpdated: number
}