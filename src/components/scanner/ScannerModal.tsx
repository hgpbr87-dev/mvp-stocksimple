import { useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { X, ScanLine } from 'lucide-react'

interface ScannerModalProps {
  onClose: () => void
  onScan: (codigo: string) => void
}

export function ScannerModal({ onClose, onScan }: ScannerModalProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const [error, setError] = useState('')
  const [isScanning, setIsScanning] = useState(false)

  useEffect(() => {
    const startScanner = async () => {
      try {
        scannerRef.current = new Html5Qrcode('scanner-video')
        
        await scannerRef.current.start(
          { facingMode: 'environment' },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 }
          },
          (decodedText) => {
            // Éxito
            onScan(decodedText)
            stopScanner()
          },
          () => {
            // Error de escaneo (ignorar, sigue intentando)
          }
        )
        
        setIsScanning(true)
      } catch (err) {
        setError('No se pudo acceder a la cámara. Verificá los permisos.')
        console.error(err)
      }
    }

    startScanner()

    return () => {
      stopScanner()
    }
  }, [])

  const stopScanner = async () => {
    if (scannerRef.current && isScanning) {
      try {
        await scannerRef.current.stop()
      } catch (e) {
        // Ignorar error al detener
      }
    }
    scannerRef.current = null
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-black/80">
        <div className="flex items-center gap-2 text-white">
          <ScanLine size={24} />
          <span className="font-medium">Escanear código</span>
        </div>
        
        <button 
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
        >
          <X size={20} />
        </button>
      </div>

      {/* Scanner */}
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <div id="scanner-video" className="w-full max-w-sm aspect-square rounded-2xl overflow-hidden" />
        
        {error && (
          <div className="mt-4 p-4 bg-red-500/20 text-red-200 rounded-xl text-center">
            {error}
          </div>
        )}
        
        <p className="mt-6 text-white/70 text-center">
          Enfocá el código de barras dentro del recuadro
        </p>
        
        {/* Botón para simular escaneo (testing) */}
        <div className="mt-8 space-y-2">
          <p className="text-white/50 text-sm text-center">Para testing:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => {
                onScan('7791234567890') // Coca Cola
                stopScanner()
              }}
              className="px-3 py-1 bg-white/10 text-white text-sm rounded-lg"
            >
              Coca Cola
            </button>
            <button
              onClick={() => {
                onScan('7799876543210') // Pepitos
                stopScanner()
              }}
              className="px-3 py-1 bg-white/10 text-white text-sm rounded-lg"
            >
              Pepitos
            </button>
            <button
              onClick={() => {
                onScan('9999999999999') // Producto nuevo
                stopScanner()
              }}
              className="px-3 py-1 bg-white/10 text-white text-sm rounded-lg"
            >
              Código nuevo
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
