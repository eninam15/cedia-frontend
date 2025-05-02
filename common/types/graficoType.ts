export interface DataType {
  nombre: string
  valor: number
  color?: string
  porcentaje?: number
}

export interface ChartDataType {
  nombre: string
  icono?: string
  datos: DataType[]
}

export interface SkaterChart {
  entidad: string
  coordenadas: [number, number]
}
