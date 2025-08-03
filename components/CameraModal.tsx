import { useState } from 'react'
import { Camera, X, Check } from 'lucide-react'
import { useCamera } from '@/hooks/useCamera'

interface CameraModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export function CameraModal({ isOpen, onClose, onSuccess }: CameraModalProps) {
  const { videoRef, openCamera, closeCamera, capturePhoto, isOpen: cameraOpen } = useCamera()
  const [capturedImage, setCapturedImage] = useState<string | null>(null)

  const handleOpenCamera = async () => {
    await openCamera()
  }

  const handleCapture = () => {
    const photo = capturePhoto()
    if (photo) {
      setCapturedImage(photo)
      closeCamera()
      setTimeout(() => {
        onSuccess()
        handleClose()
      }, 1000)
    }
  }

  const handleClose = () => {
    closeCamera()
    setCapturedImage(null)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Registrar Bebida</h2>
          <button onClick={handleClose} className="p-1">
            <X size={24} />
          </button>
        </div>

        {!cameraOpen && !capturedImage && (
          <div className="text-center">
            <p className="mb-4">Tire uma foto para registrar sua bebida</p>
            <button
              onClick={handleOpenCamera}
              className="bg-water-blue text-white px-6 py-3 rounded-lg flex items-center gap-2 mx-auto"
            >
              <Camera size={20} />
              Abrir Câmera
            </button>
          </div>
        )}

        {cameraOpen && (
          <div className="text-center">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full rounded-lg mb-4"
            />
            <button
              onClick={handleCapture}
              className="bg-water-blue text-white px-6 py-3 rounded-lg"
            >
              Capturar Foto
            </button>
          </div>
        )}

        {capturedImage && (
          <div className="text-center">
            <img src={capturedImage} alt="Captured" className="w-full rounded-lg mb-4" />
            <div className="flex items-center gap-2 text-green-600 justify-center">
              <Check size={20} />
              <span>Bebida registrada com sucesso!</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}