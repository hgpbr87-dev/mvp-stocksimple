export interface Producto {
  id: string
  nombre: string
  descripcion?: string
  codigo_barras?: string
  sku?: string
  stock_actual: number
  stock_minimo: number
  precio?: number
  costo?: number
  foto_url?: string
  updated_at: string
  categoria?: string
}

export interface Movimiento {
  id: string
  producto_id: string
  producto_nombre: string
  tipo: 'entrada' | 'salida' | 'ajuste'
  cantidad: number
  stock_anterior: number
  stock_nuevo: number
  motivo?: string
  created_at: string
}

export interface ProductoFormData {
  nombre: string
  descripcion?: string
  codigo_barras?: string
  sku?: string
  stock_actual: number
  stock_minimo: number
  precio?: number
  costo?: number
  categoria?: string
}

export type Categoria = 'Bebidas' | 'Alimentos' | 'Limpieza' | 'Otros'
