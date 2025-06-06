export interface VariabeType {
  id: string
  nombre: string
  codigoGrafica: string
  dimension: string
}

export interface SubsectoresType {
  id: string
  nombre: string
  icono: string
  variables: VariabeType[]
}

export interface SectorType {
  id: string
  nombre: string
  colorPrimario: string
  colorSecundario: string
  colorTerciario: string
  subsectores: SubsectoresType[]
}

export interface OptionCodigoMefpType {
  key: string
  value: string
  label: string
}
export interface FiltroType {
  codigoMefp: OptionCodigoMefpType | null
  codigoNivel: string
  codigoSector: string
}

export interface EntidadType {
  id: string
  codigoMefp: string
  nombre: string
  coordenadasGeograficas: number[][]
}

export interface NivelGobiernoType {
  codigo: string
  nombre: string
  entidades: EntidadType[]
}

export interface PeticionNivelType {
  [codigoNivel: string]: NivelGobiernoType
}
