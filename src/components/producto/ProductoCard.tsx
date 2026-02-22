import { useState } from 'react'
import { Producto } from '../../types'
import { 
  Package, 
  AlertTriangle, 
  Minus, 
  Plus,
  Barcode,
  Trash2,
  Edit3
} from 'lucide-react'
import { useStore } from '../../stores/useStore'
import { ProductoModal } from './ProductoModal'

interface ProductoCardProps {
  producto: Producto
}

export function ProductoCard({ producto }: ProductoCardProps) {
  const [showEditar, setShowEditar] = useState(false)
  const [showConfirmDelete, setShowConfirmDelete] = useState(false)
  const { updateStock, deleteProducto } = useStore()

  const isStockBajo = producto.stock_minimo > 0 && producto.stock_actual > 0 && producto.stock_actual <= producto.stock_minimo
  const isSinStock = producto.stock_actual === 0

  const handleAdjustStock = (delta: number) => {
    const nuevoStock = Math.max(0, producto.stock_actual + delta)
    updateStock(producto.id, nuevoStock, delta > 0 ? 'Entrada manual' : 'Salida manual')
  }

  const handleDelete = () => {
    deleteProducto(producto.id)
    setShowConfirmDelete(false)
  }

  const formatCurrency = (amount?: number) => {
    if (!amount) return '-'
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(amount)
  }

  return (
    <>
      <div className={`card transition-all hover:shadow-md ${
        isSinStock ? 'border-red-300 bg-red-50/50' : 
        isStockBajo ? 'border-orange-300 bg-orange-50/50' : ''
      }`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold">{producto.nombre}</h3>
              {isSinStock && (
                <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full font-medium">
                  Sin stock
                </span>
              )}
              {isStockBajo && !isSinStock && (
                <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded-full font-medium">
                  Stock bajo
                </span>
              )}
            </div>
            
            {producto.descripcion && (
              <p className="text-sm text-gray-500 mb-1">{producto.descripcion}</p>
            )}
            
            {producto.codigo_barras && (
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <Barcode size={12} />
                <span>{producto.codigo_barras}</span>
              </div>
            )}
            
            <div className="flex items-center gap-4 mt-2 text-sm">
              {producto.precio && (
                <span className="text-green-600 font-medium">
                  {formatCurrency(producto.precio)}
                </span>
              )}
              {producto.categoria && (
                <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs"
                >
                  {producto.categoria}
                </span>
              )}
            </div>
          </div>
          
          <div className="text-right ml-4">
            <p className={`text-2xl font-bold ${
              isSinStock ? 'text-red-600' : 
              isStockBajo ? 'text-orange-600' : 'text-gray-900'
            }`}>
              {producto.stock_actual}
            </p>
            <p className="text-xs text-gray-500">unidades</p>
            
            {producto.stock_minimo > 0 && (
              <p className="text-xs text-gray-400 mt-1">
                Mín: {producto.stock_minimo}
              </p>
            )}
          </div>
        </div>

        {/* Controles de stock */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleAdjustStock(-1)}
              className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center hover:bg-red-200 transition-colors active:scale-95"
              disabled={producto.stock_actual <= 0}
            >
              <Minus size={18} />
            </button>
            
            <button
              onClick={() => handleAdjustStock(1)}
              className="w-10 h-10 rounded-xl bg-green-100 text-green-600 flex items-center justify-center hover:bg-green-200 transition-colors active:scale-95"
            >
              <Plus size={18} />
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowEditar(true)}
              className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-colors"
            >
              <Edit3 size={18} />
            </button>
            
            <button
              onClick={() => setShowConfirmDelete(true)}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Modales */}
      {showEditar && (
        <ProductoModal 
          productoInicial={producto}
          onClose={() => setShowEditar(false)}
          modo="editar"
        />
      )}

      {showConfirmDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="text-red-600" size={24} />
              </div>
              
              <h3 className="text-lg font-semibold mb-2">¿Eliminar producto?</h3>
              <p className="text-gray-600 mb-6">
                Estás por eliminar "{producto.nombre}". Esta acción no se puede deshacer.
              </p>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmDelete(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 btn-danger"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
