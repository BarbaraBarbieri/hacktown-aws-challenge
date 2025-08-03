import { useState, useEffect } from 'react'
import { WaterLevel } from '@/types'

const MINUTE = 60 * 1000
const HOUR = 60 * MINUTE
const WATER_DECREASE_DURATION = 5 * MINUTE // 2 * HOUR

export function useWaterLevel() {
  const [waterLevel, setWaterLevel] = useState<WaterLevel>({
    percentage: 100,
    lastUpdated: Date.now()
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setWaterLevel(prev => {
        const now = Date.now()
        const timePassed = now - prev.lastUpdated
        const decreaseAmount = (timePassed / WATER_DECREASE_DURATION) * 100
        const newPercentage = Math.max(0, prev.percentage - decreaseAmount)
        
        return {
          percentage: newPercentage,
          lastUpdated: now
        }
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const refillWater = () => {
    setWaterLevel({
      percentage: 100,
      lastUpdated: Date.now()
    })
  }

  return { waterLevel: waterLevel.percentage, refillWater }
}