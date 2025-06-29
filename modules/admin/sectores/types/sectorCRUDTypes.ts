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
export interface SubsectorForm {
  id: string
  nombre: string
  icono: string
  visualizaciones: vistas[]
}
export interface SectorForm {
  id: string
  nombre: string
  colorPrimario: string
  colorSecundario: string
  colorTerciario: string
  estado: string
  subsectores: SubsectorForm[]
}
export interface CrearEditarSubsectorType {
  id?: string
  nombre?: string
  icono?: iconoType
  visualizaciones?: string[]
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
export interface GuardarVisualizacionDto {
  id?: string
  codigoVista: string
  estado?: string
}
export interface ActualizarSubsectorCompletoDto {
  id?: string
  nombre: string
  icono: string
  visualizaciones: GuardarVisualizacionDto[]
}
export interface ActualizarSectorCompletoDto extends CrearEditarSectorType {
  subsectores: ActualizarSubsectorCompletoDto[]
}
