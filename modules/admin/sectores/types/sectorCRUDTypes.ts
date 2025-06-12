export interface iconoType {
  key: string
  value: string
  label: string
}
export interface vistaType {
  id: string
  codigo: string
  nombre: string
}

export interface vistas {
  id: string
  codigoVista: string
}
export interface SubsectorCRUDType {
  id?: string
  nombre: string
  icono: string
  // PENSAR
  visualizaciones: vistas[]
}

export interface SectorCRUDType {
  id: string
  nombre: string
  colorPrimario: string
  colorSecundario: string
  colorTerciario: string
  estado: string
  subsectores: SubsectorCRUDType[]
}
export interface CrearEditarSubsectorType {
  id?: string
  nombre?: string
  icono?: iconoType
  visualizaciones?: Array<string>
}
export interface CrearEditarSectorType {
  id?: string
  nombre?: string
  colorPrimario: string
  colorSecundario: string
  colorTerciario: string
  estado?: string
}
export interface CrearEditarSectorConSubsectores extends CrearEditarSectorType {
  subsectores: CrearEditarSubsectorType[]
}
