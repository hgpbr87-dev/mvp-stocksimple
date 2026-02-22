import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Producto, Movimiento, Categoria } from '../types'

// DATOS FICTICIOS INICIALES
const productosFicticios: Producto[] = [
  {
    id: '1',
    nombre: 'Coca Cola 2.25L',
    descripcion: 'Gaseosa Coca Cola botella familiar',
    codigo_barras: '7791234567890',
    sku: 'CC225',
    stock_actual: 15,
    stock_minimo: 5,
    precio: 1800,
    costo: 1200,
    categoria: 'Bebidas',
    updated_at: new Date().toISOString()
  },
  {
    id: '2',
    nombre: 'Pepitos Triple',
    descripcion: 'Galletitas Pepitos chocolate',
    codigo_barras: '7799876543210',
    sku: 'PEP3',
    stock_actual: 8,
    stock_minimo: 10,
    precio: 850,
    costo: 600,
    categoria: 'Alimentos',
    updated_at: new Date().toISOString()
  },
  {
    id: '3',
    nombre: 'Lays Clásicas 150g',
    descripcion: 'Papas fritas Lays',
    codigo_barras: '7795555555555',
    sku: 'LAY150',
    stock_actual: 3,
    stock_minimo: 5,
    precio: 1200,
    costo: 850,
    categoria: 'Alimentos',
    updated_at: new Date().toISOString()
  },
  {
    id: '4',
    nombre: 'Manaos Cola 2L',
    descripcion: 'Gaseosa Manaos cola',
    codigo_barras: '7791111111111',
    sku: 'MAN2L',
    stock_actual: 25,
    stock_minimo: 8,
    precio: 950,
    costo: 650,
    categoria: 'Bebidas',
    updated_at: new Date().toISOString()
  },
  {
    id: '5',
    nombre: 'Dettol Líquido 500ml',
    descripcion: 'Desinfectante Dettol',
    codigo_barras: '7792222222222',
    sku: 'DET500',
    stock_actual: 2,
    stock_minimo: 3,
    precio: 2100,
    costo: 1500,
    categoria: 'Limpieza',
    updated_at: new Date().toISOString()
  },
  {
    id: '6',
    nombre: 'Cerveza Quilmes 1L',
    descripcion: 'Cerveza Quilmes botella litro',
    codigo_barras: '7793333333333',
    sku: 'QUI1L',
    stock_actual: 30,
    stock_minimo: 12,
    precio: 1400,
    costo: 980,
    categoria: 'Bebidas',
    updated_at: new Date().toISOString()
  },
  {
    id: '7',
    nombre: 'Oreo Original',
    descripcion: 'Galletitas Oreo paquete',
    codigo_barras: '7794444444444',
    sku: 'OREO',
    stock_actual: 0,
    stock_minimo: 6,
    precio: 950,
    costo: 680,
    categoria: 'Alimentos',
    updated_at: new Date().toISOString()
  },
  {
    id: '8',
    nombre: 'Desodorante Rexona',
    descripcion: 'Desodorante Rexona aerosol',
    codigo_barras: '7796666666666',
    sku: 'REX',
    stock_actual: 12,
    stock_minimo: 4,
    precio: 1850,
    costo: 1300,
    categoria: 'Limpieza',
    updated_at: new Date().toISOString()
  }
]

const movimientosFicticios: Movimiento[] = [
  {
    id: 'm1',
    producto_id: '1',
    producto_nombre: 'Coca Cola 2.25L',
    tipo: 'salida',
    cantidad: 3,
    stock_anterior: 18,
    stock_nuevo: 15,
    motivo: 'Venta',
    created_at: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 'm2',
    producto_id: '2',
    producto_nombre: 'Pepitos Triple',
    tipo: 'salida',
    cantidad: 2,
    stock_anterior: 10,
    stock_nuevo: 8,
    motivo: 'Venta',
    created_at: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: 'm3',
    producto_id: '5',
    producto_nombre: 'Dettol Líquido 500ml',
    tipo: 'entrada',
    cantidad: 10,
    stock_anterior: 0,
    stock_nuevo: 10,
    motivo: 'Compra proveedor',
    created_at: new Date(Date.now() - 86400000).toISOString()
  }
]

interface StoreState {
  productos: Producto[]
  movimientos: Movimiento[]
  categorias: Categoria[]
  isLoading: boolean
  
  // Actions
  addProducto: (producto: Omit<Producto, 'id' | 'updated_at'>) => void
  updateProducto: (id: string, data: Partial<Producto>) => void
  deleteProducto: (id: string) => void
  updateStock: (id: string, nuevoStock: number, motivo?: string) => void
  getProductoById: (id: string) => Producto | undefined
  getProductoByCodigo: (codigo: string) => Producto | undefined
  getProductosStockBajo: () => Producto[]
  getProductosSinStock: () => Producto[]
  getStats: () => {
    total: number
    stockBajo: number
    sinStock: number
    valorInventario: number
  }
  searchProductos: (query: string) => Producto[]
  resetData: () => void
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      productos: productosFicticios,
      movimientos: movimientosFicticios,
      categorias: ['Bebidas', 'Alimentos', 'Limpieza', 'Otros'],
      isLoading: false,

      addProducto: (productoData) => {
        const newProducto: Producto = {
          ...productoData,
          id: crypto.randomUUID(),
          updated_at: new Date().toISOString()
        }
        set((state) => ({
          productos: [...state.productos, newProducto]
        }))
      },

      updateProducto: (id, data) => {
        set((state) => ({
          productos: state.productos.map((p) =>
            p.id === id ? { ...p, ...data, updated_at: new Date().toISOString() } : p
          )
        }))
      },

      deleteProducto: (id) => {
        set((state) => ({
          productos: state.productos.filter((p) => p.id !== id)
        }))
      },

      updateStock: (id, nuevoStock, motivo) => {
        const producto = get().productos.find((p) => p.id === id)
        if (!producto) return

        const stockAnterior = producto.stock_actual
        
        // Actualizar producto
        set((state) => ({
          productos: state.productos.map((p) =>
            p.id === id ? { ...p, stock_actual: nuevoStock, updated_at: new Date().toISOString() } : p
          )
        }))

        // Registrar movimiento
        const movimiento: Movimiento = {
          id: crypto.randomUUID(),
          producto_id: id,
          producto_nombre: producto.nombre,
          tipo: nuevoStock > stockAnterior ? 'entrada' : 'salida',
          cantidad: Math.abs(nuevoStock - stockAnterior),
          stock_anterior: stockAnterior,
          stock_nuevo: nuevoStock,
          motivo: motivo || (nuevoStock > stockAnterior ? 'Ajuste entrada' : 'Ajuste salida'),
          created_at: new Date().toISOString()
        }

        set((state) => ({
          movimientos: [movimiento, ...state.movimientos]
        }))
      },

      getProductoById: (id) => {
        return get().productos.find((p) => p.id === id)
      },

      getProductoByCodigo: (codigo) => {
        return get().productos.find((p) => p.codigo_barras === codigo || p.sku === codigo)
      },

      getProductosStockBajo: () => {
        return get().productos.filter(
          (p) => p.stock_minimo > 0 && p.stock_actual > 0 && p.stock_actual <= p.stock_minimo
        )
      },

      getProductosSinStock: () => {
        return get().productos.filter((p) => p.stock_actual === 0)
      },

      getStats: () => {
        const productos = get().productos
        const stockBajo = productos.filter(
          (p) => p.stock_minimo > 0 && p.stock_actual > 0 && p.stock_actual <= p.stock_minimo
        ).length
        const sinStock = productos.filter((p) => p.stock_actual === 0).length
        const valorInventario = productos.reduce((acc, p) => acc + (p.stock_actual * (p.costo || 0)), 0)

        return {
          total: productos.length,
          stockBajo,
          sinStock,
          valorInventario
        }
      },

      searchProductos: (query) => {
        const lowerQuery = query.toLowerCase()
        return get().productos.filter(
          (p) =>
            p.nombre.toLowerCase().includes(lowerQuery) ||
            p.codigo_barras?.includes(lowerQuery) ||
            p.sku?.toLowerCase().includes(lowerQuery) ||
            p.categoria?.toLowerCase().includes(lowerQuery)
        )
      },

      resetData: () => {
        set({
          productos: productosFicticios,
          movimientos: movimientosFicticios
        })
      }
    }),
    {
      name: 'stocksimple-storage'
    }
  )
)
