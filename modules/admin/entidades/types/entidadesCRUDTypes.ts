import { FieldValues } from 'react-hook-form'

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

export interface EntidadCoordenadasType {
  id: string
  nombre: string
  codigoMefp: string
  coordenadasGeograficas: Array<[number, number]>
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
  datosGenerales: DatoGeneralArrayType[]
}

export interface CrearEditarAutoridadType {
  id?: string
  nombre: string
  sexo: string
  organizacionPolitica: string
  cargo: string
  votacion: string
  idEntidad: string
  tipo: string
  datosGenerales: DatoGeneralArrayType[]
  autoridades: CrearEditarAutoridadType[]
}
export interface subirAutoridadArchivoType {
  archivo: FileList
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

export interface NivelGobiernoAutonomoData {
  codigo: string
  nombre: string
  entidades: EntidadCoordenadasType[]
  nivel: NivelType
}
export interface mapaGobiernoAutonomoType {
  GAD: NivelGobiernoAutonomoData
  GAM: NivelGobiernoAutonomoData
  GAR: NivelGobiernoAutonomoData
  GAIOC: NivelGobiernoAutonomoData
  [key: string]: NivelGobiernoAutonomoData
}
export interface EntidadType {
  id: string
  codigoMefp: string
  nombre: string
  coordenadasGeograficas: number[][]
}
export interface AutoridadType {
  nombre: string
  sexo: string
  organizacionPolitica: string
  cargo: string
  votacion: number
  tipo: string
}
export interface DatosGeneralesType {
  id: string
  nombre: string
  codigoMefp: string
  codigoDepartamento: string
  codigoNivel: string
  poblacionActual: number
  poblacionAnterior: number
  progresionPoblacional: number
  autoridad: AutoridadType[]
  datosEntidadGeneral: DatoEntidadGeneralType[]
}
export interface DatoEntidadGeneralType {
  valor: string
  datoGeneral: { nombre: string; tipo: string }
}
export interface DatoGeneralType {
  id: string
  nombre: string
  valor: string
}
export interface CrearEditarDatoGeneralType {
  nombre: string
  valor: string
}

export interface DatoGeneralArrayType {
  id: string
  nombre: string
  valor: string
}
export interface CrearEditarEntidadType2 extends FieldValues {
  id?: string
  codigoMefp: string
  codigoDepartamento: string
  nombre: string
  codigoNivel: string
  poblacionActual: number
  poblacionAnterior: number
  normaBasica: string
  coordenadas: any
  datosGenerales: DatoGeneralArrayType[]
}
