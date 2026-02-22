import { useState } from 'react'
import { Producto, Categoria } from '../../types'
import { useStore } from '../../stores/useStore'
import { X, Package, Barcode, DollarSign, AlertCircle } from 'lucide-react'

interface ProductoModalProps {
  productoInicial?: Producto
  onClose: () => void
  modo?: 'crear' | 'editar'
}

export function ProductoModal({ productoInicial, onClose, modo = 'crear' }: ProductoModalProps) {
  const { addProducto, updateProducto, categorias } = useStore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    nombre: productoInicial?.nombre || '',
    descripcion: productoInicial?.descripcion || '',
    codigo_barras: productoInicial?.codigo_barras || '',
    sku: productoInicial?.sku || '',
    stock_actual: productoInicial?.stock_actual ?? 0,
    stock_minimo: productoInicial?.stock_minimo ?? 0,
    precio: productoInicial?.precio || '',
    costo: productoInicial?.costo || '',
    categoria: productoInicial?.categoria || 'Otros'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!formData.nombre.trim()) {
      setError('El nombre es obligatorio')
      return
    }

    setIsSubmitting(true)

    const productoData = {
      ...formData,
      precio: formData.precio ? Number(formData.precio) : undefined,
      costo: formData.costo ? Number(formData.costo) : undefined
    }

    if (modo === 'editar' && productoInicial) {
      updateProducto(productoInicial.id, productoData)
    } else {
      addProducto(productoData)
    }

    setIsSubmitting(false)
    onClose()
  }

  const handleChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
      <div className="bg-white w-full max-w-lg rounded-t-2xl sm:rounded-2xl max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
              <Package className="text-primary-600" size={20} />
            </div>
            <div>
              <h2 className="font-semibold">
                {modo === 'editar' ? 'Editar producto' : 'Nuevo producto'}
              </h2>
              <p className="text-sm text-gray-500">
                {modo === 'editar' ? 'Actualizá los datos' : 'Completá la información'}
              </p>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-700 p-3 rounded-xl flex items-center gap-2">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre *
            </label>
            <input
              type="text"
              value={formData.nombre}
              onChange={(e) => handleChange('nombre', e.target.value)}
              className="input-field"
              placeholder="Ej: Coca Cola 2.25L"
              required
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripción
            </label>
            <input
              type="text"
              value={formData.descripcion}
              onChange={(e) => handleChange('descripcion', e.target.value)}
              className="input-field"
              placeholder="Descripción opcional"
            />
          </div>

          {/* Código y SKU */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="flex items-center gap-1">
                  <Barcode size={14} /> Código de barras
                </span>
              </label>
              <input
                type="text"
                value={formData.codigo_barras}
                onChange={(e) => handleChange('codigo_barras', e.target.value)}
                className="input-field"
                placeholder="779..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                SKU
              </label>
              <input
                type="text"
                value={formData.sku}
                onChange={(e) => handleChange('sku', e.target.value)}
                className="input-field"
                placeholder="Código interno"
              />
            </div>
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoría
            </label>
            <select
              value={formData.categoria}
              onChange={(e) => handleChange('categoria', e.target.value)}
              className="input-field"
            >
              {categorias.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Stock */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock actual *
              </label>
              <input
                type="number"
                min="0"
                value={formData.stock_actual}
                onChange={(e) => handleChange('stock_actual', parseInt(e.target.value) || 0)}
                className="input-field"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock mínimo
              </label>
              <input
                type="number"
                min="0"
                value={formData.stock_minimo}
                onChange={(e) => handleChange('stock_minimo', parseInt(e.target.value) || 0)}
                className="input-field"
                placeholder="Alerta cuando baje de..."
              />
            </div>
          </div>

          {/* Precios */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <span className="flex items-center gap-1">
                  <DollarSign size={14} /> Precio venta
                </span>
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.precio}
                onChange={(e) => handleChange('precio', e.target.value)}
                className="input-field"
                placeholder="0.00"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Costo
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.costo}
                onChange={(e) => handleChange('costo', e.target.value)}
                className="input-field"
                placeholder="0.00"
              />
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancelar
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 btn-primary disabled:opacity-50"
            >
              {isSubmitting ? 'Guardando...' : modo === 'editar' ? 'Guardar cambios' : 'Crear producto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
