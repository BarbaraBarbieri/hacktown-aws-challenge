import { useState, useRef } from 'react'

export function useCamera() {
  const [isOpen, setIsOpen] = useState(false)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const openCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      })
      setStream(mediaStream)
      setIsOpen(true)
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
    }
  }

  const closeCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop())
      setStream(null)
    }
    setIsOpen(false)
  }

  const capturePhoto = (): string | null => {
    if (!videoRef.current) return null

    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    
    if (!context) return null

    canvas.width = videoRef.current.videoWidth
    canvas.height = videoRef.current.videoHeight
    context.drawImage(videoRef.current, 0, 0)
    
    return canvas.toDataURL('image/jpeg')
  }

  return {
    isOpen,
    videoRef,
    openCamera,
    closeCamera,
    capturePhoto
  }
}