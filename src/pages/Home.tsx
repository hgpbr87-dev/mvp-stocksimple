import { useEffect, useState } from 'react'
import { Producto, Movimiento } from '../types'
import { useStore } from '../stores/useStore'
import { 
  Package, 
  AlertTriangle, 
  Search, 
  Plus, 
  QrCode, 
  ArrowUp, 
  ArrowDown,
  TrendingUp,
  DollarSign,
  History
} from 'lucide-react'
import { ProductoCard } from '../components/producto/ProductoCard'
import { ScannerModal } from '../components/scanner/ScannerModal'
import { ProductoModal } from '../components/producto/ProductoModal'
import { StatsCard } from '../components/ui/StatsCard'

export default function Home() {
  const [busqueda, setBusqueda] = useState('')
  const [showScanner, setShowScanner] = useState(false)
  const [showNuevoProducto, setShowNuevoProducto] = useState(false)
  const [productoEscaneado, setProductoEscaneado] = useState<Producto | null>(null)
  
  const { 
    productos, 
    movimientos,
    getStats, 
    getProductosStockBajo, 
    getProductosSinStock,
    searchProductos,
    getProductoByCodigo
  } = useStore()

  const stats = getStats()
  const productosStockBajo = getProductosStockBajo()
  const productosSinStock = getProductosSinStock()
  
  const productosFiltrados = busqueda 
    ? searchProductos(busqueda)
    : productos.slice(0, 6) // Mostrar primeros 6 si no hay búsqueda

  const handleScan = (codigo: string) => {
    const producto = getProductoByCodigo(codigo)
    if (producto) {
      setProductoEscaneado(producto)
    } else {
      // Crear nuevo producto con ese código
      setShowNuevoProducto(true)
    }
    setShowScanner(false)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(amount)
  }

  return (
    <div className="space-y-4 pb-20">
      {/* Header con stats */}
      <div className="grid grid-cols-2 gap-3">
        <StatsCard 
          icon={Package}
          label="Productos"
          value={stats.total}
          color="primary"
        />
        <StatsCard 
          icon={DollarSign}
          label="Valor inventario"
          value={formatCurrency(stats.valorInventario)}
          color="green"
          isCurrency
        />
      </div>

      {/* Alertas */}
      {(productosStockBajo.length > 0 || productosSinStock.length > 0) && (
        <div className="space-y-2">
          {productosSinStock.length > 0 && (
            <div className="card bg-red-50 border-red-200">
              <div className="flex items-center gap-2 text-red-700">
                <AlertTriangle size={20} />
                <span className="font-medium">{productosSinStock.length} sin stock</span>
              </div>
            </div>
          )}
          
          {productosStockBajo.length > 0 && (
            <div className="card bg-orange-50 border-orange-200">
              <div className="flex items-center gap-2 text-orange-700">
                <TrendingUp size={20} />
                <span className="font-medium">{productosStockBajo.length} con stock bajo</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Búsqueda */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Buscar producto o escanear código..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="input-field pl-12 pr-12"
        />
        <button 
          onClick={() => setShowScanner(true)}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-primary-600"
        >
          <QrCode size={20} />
        </button>
      </div>

      {/* Lista de productos */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{busqueda ? 'Resultados' : 'Productos'}</h2>
          {busqueda && (
            <button 
              onClick={() => setBusqueda('')}
              className="text-sm text-primary-600"
            >
              Limpiar
            </button>
          )}
        </div>

        {productosFiltrados.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Package size={48} className="mx-auto mb-4 opacity-30" />
            <p>No se encontraron productos</p>
            {busqueda && (
              <p className="text-sm mt-2">Probá con otro término o escaneá el código</p>
            )}
          </div>
        ) : (
          productosFiltrados.map(producto => (
            <ProductoCard key={producto.id} producto={producto} />
          ))
        )}
      </div>

      {/* Últimos movimientos */}
      {movimientos.length > 0 && !busqueda && (
        <div className="space-y-3 pt-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <History size={20} />
            Últimos movimientos
          </h2>
          
          <div className="space-y-2">
            {movimientos.slice(0, 5).map((mov) => (
              <div key={mov.id} className="card flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    mov.tipo === 'entrada' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {mov.tipo === 'entrada' ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{mov.producto_nombre}</p>
                    <p className="text-xs text-gray-500">{mov.motivo}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${
                    mov.tipo === 'entrada' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {mov.tipo === 'entrada' ? '+' : '-'}{mov.cantidad}
                  </p>
                  <p className="text-xs text-gray-500">{new Date(mov.created_at).toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FABs */}
      <div className="fixed bottom-24 right-4 flex flex-col gap-3">
        <button 
          onClick={() => setShowScanner(true)} 
          className="fab bg-gray-800"
          title="Escanear código"
        >
          <QrCode size={24} />
        </button>
        
        <button 
          onClick={() => setShowNuevoProducto(true)}
          className="fab"
          title="Agregar producto"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Modales */}
      {showScanner && (
        <ScannerModal 
          onClose={() => setShowScanner(false)} 
          onScan={handleScan}
        />
      )}

      {showNuevoProducto && (
        <ProductoModal 
          onClose={() => {
            setShowNuevoProducto(false)
            setProductoEscaneado(null)
          }}
          productoInicial={productoEscaneado}
        />
      )}

      {productoEscaneado && !showNuevoProducto && (
        <ProductoModal 
          onClose={() => setProductoEscaneado(null)}
          productoInicial={productoEscaneado}
          modo="editar"
        />
      )}
    </div>
  )
}
