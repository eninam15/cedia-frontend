import { ChartDataType } from '../../../common/types/graficoType'
import { EntidadType } from '../../admin/entidades/types/entidadesCRUDTypes'

export interface GraficoSeleccionado {
  codigoGrafica: string
  titulo: string
  subTitulo: string
  datos: ChartDataType[]
}

export interface VariableType {
  id: string
  nombre: string
  codigoGrafica: string
  dimension: string
}

export interface SubsectoresType {
  id: string
  nombre: string
  icono: string
  variables: VariableType[]
}
export interface SubsectoresMapasType {
  id: string
  nombre: string
  icono: string
  variables: VariableMapaType[]
}
export interface VariableMapaType {
  id: string
  nombre: string
  subvariables: SubvariableMapaType[]
}
export interface SubvariableMapaType {
  id: string
  nombre: string
  agrupador: boolean
  registros: RegistroMapaType[]
}
export interface RegistroMapaType {
  idEntidad: string
  idSubvariable: string
  valor: string
}
export interface SectorMapaType {
  id: string
  nombre: string
  subsectores: SubsectoresMapasType[]
}
export interface SectorType {
  id: string
  nombre: string
  colorPrimario: string
  colorSecundario: string
  colorTerciario: string
  subsectores: SubsectoresType[]
}

export interface OpcionCodigoMefpType {
  key: string
  value: string
  label: string
}
export interface FiltroType {
  codigoMefp: OpcionCodigoMefpType | null
  codigoNivel: string
  codigoSector: string
}

export interface NivelGobiernoType {
  codigo: string
  nombre: string
  entidades: EntidadType[]
}

export interface PeticionNivelType {
  [codigoNivel: string]: NivelGobiernoType
}
