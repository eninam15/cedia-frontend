export interface DataType {
  nombre: string
  valor: number
  porcentaje?: number
}

export interface ChartDataType {
  nombre: string
  datos: DataType[]
}

export interface SkaterChart {
  entidad: string
  coordenadas: [number, number]
}
