export interface vistaType {
  id: string
  codigo: string
  nombre: string
}
export interface SubsectorCRUDType {
  id?: string
  nombre: string
  icono: string
  visualizaciones: vistaType[]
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
export interface CrearEditarSectorType {
  id?: string
  nombre?: string
  colorPrimario?: string
  colorSecundario?: string
  colorTerciario?: string
  estado?: string
}

export interface CrearEditarSubsectorType {
  id?: string
  nombre?: string
  icono?: string
  visualizaciones?: Array<string>
}

export interface CrearEditarSectorConSubsectores extends CrearEditarSectorType {
  subsectores: CrearEditarSubsectorType[]
}
