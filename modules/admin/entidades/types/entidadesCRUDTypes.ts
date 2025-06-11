export interface EntidadCRUDType {
  id: string
  nombre: string
  codigoMefp: string
  codigoDepartamento: string  
  codigoNivel: string
  poblacionActual: number
  poblacionAnterior: number
  progresionPoblacional: number
  normaBasica: string
  coordenadas: any
  estado: string
}

export interface CrearEditarEntidadType {
  id?: string
  codigoMefp: string
  codigoDepartamento: string
  nombre: string
  codigoNivel: string
  poblacionActual: number
  poblacionAnterior: number
  normaBasica: string
  coordenadas: any
}

export interface NivelType {
  id: string
  codigo: string
  nombre: string
}

export interface DepartamentoType {
  id: string
  codigo: string
  nombre: string
}

export interface EntidadType {
  id: string
  codigoMefp: string
  nombre: string
  coordenadasGeograficas: number[][]
}