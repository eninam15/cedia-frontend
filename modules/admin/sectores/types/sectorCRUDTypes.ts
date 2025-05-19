//Crud de Sector
export interface SectorCRUDType {
  id: string
  colorPrimario: string
  colorSecundario: string
  colorTerciario: string
  nombre: string
  estado: string
}

// Crear SectorType
export interface CrearEditarSectorType {
  id?: string
  colorPrimario?: string
  colorSecundario?: string
  colorTerciario?: string
  nombre?: string
  estado?: string
}
