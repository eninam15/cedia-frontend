import { ChartDataType } from '../../../../types/graficoType'
import { CoordenadasType } from '../dispersion/ScatterChart'

export const datosMuestraSimple = [
  {
    nombre: 'Poblacion',
    datos: [
      { nombre: 'Lun', valor: 1397, color: '#F06292' },
      { nombre: 'Mar', valor: 1127, color: '#37a2da' },
      { nombre: 'Mie', valor: 1523, color: '#66BB6A' },
      { nombre: 'Jue', valor: 923, color: '#9fe6b8' },
      { nombre: 'Vie', valor: 844, color: '#e062ae' },
      { nombre: 'Sab', valor: 1744, color: '#4FC3F7' },
    ],
  },
]

export const datosMuestraAgrupado: ChartDataType[] = [
  {
    nombre: '2011',
    datos: [
      { nombre: 'Lun', valor: 110, color: '#FF5733' },
      { nombre: 'Mar', valor: 218, color: '#FF5733' },
      { nombre: 'Mie', valor: 103, color: '#FF5733' },
      { nombre: 'Jue', valor: 190, color: '#FF5733' },
      { nombre: 'Vie', valor: 314, color: '#FF5733' },
    ],
  },
  {
    nombre: '2012',
    datos: [
      { nombre: 'Lun', valor: 175, color: '#33FF8D' },
      { nombre: 'Mar', valor: 278, color: '#33FF8D' },
      { nombre: 'Mie', valor: 370, color: '#33FF8D' },
      { nombre: 'Jue', valor: 194, color: '#33FF8D' },
      { nombre: 'Vie', valor: 471, color: '#33FF8D' },
    ],
  },
  {
    nombre: 'Total',
    datos: [
      { nombre: 'Lun', valor: 285, color: '#3357FF' },
      { nombre: 'Mar', valor: 596, color: '#3357FF' },
      { nombre: 'Mie', valor: 473, color: '#3357FF' },
      { nombre: 'Jue', valor: 384, color: '#3357FF' },
      { nombre: 'Vie', valor: 785, color: '#3357FF' },
    ],
  },
]

export const datosMuestraPorCategoria: ChartDataType[] = [
  {
    nombre: 'Grupo 1',
    datos: [
      { nombre: 'A', valor: 110, color: '#67c23a' },
      { nombre: 'B', valor: 218, color: '#409eff' },
      { nombre: 'C', valor: 103, color: '#FF5733' },
    ],
  },
  {
    nombre: 'Grupo 2',
    datos: [
      { nombre: 'D', valor: 370, color: '#33FF8D' },
      { nombre: 'E', valor: 194, color: '#67c23a' },
      { nombre: 'F', valor: 471, color: '#409eff' },
      { nombre: 'G', valor: 110, color: '#67c23a' },
    ],
  },
]

export const datosMuestraReloj: ChartDataType[] = [
  {
    nombre: '2012',
    datos: [
      { nombre: 'Ppto. Ejec', valor: 512.45, porcentaje: 68 },
      { nombre: 'Ppto Vigente', valor: 750.66, porcentaje: 100 },
    ],
  },
  {
    nombre: '2014',
    datos: [
      { nombre: 'Ppto. Ejec', valor: 1020.0, porcentaje: 91 },
      { nombre: 'Ppto Vigente', valor: 1120.0, porcentaje: 100 },
    ],
  },
  {
    nombre: '2015',
    datos: [
      { nombre: 'Ppto. Ejec', valor: 970.32, porcentaje: 85 },
      { nombre: 'Ppto Vigente', valor: 1141.55, porcentaje: 100 },
    ],
  },
]

export const datosMuestraBarrasOpuestas: ChartDataType[] = [
  {
    nombre: '2010',
    datos: [
      { nombre: '0-3', valor: 51 },
      { nombre: '4-7', valor: 75 },
      { nombre: '8-11', valor: 55 },
      { nombre: '12-15', valor: 75 },
      { nombre: '15-30', valor: 51 },
    ],
  },

  {
    nombre: '2015',
    datos: [
      { nombre: '0-3', valor: 97 },
      { nombre: '4-7', valor: 110 },
      { nombre: '8-11', valor: 109 },
      { nombre: '12-15', valor: 81 },
      { nombre: '15-30', valor: 57 },
    ],
  },
  {
    nombre: '2020',
    datos: [
      { nombre: '0-3', valor: 102 },
      { nombre: '4-7', valor: 112 },
      { nombre: '8-11', valor: 100 },
      { nombre: '12-15', valor: 112 },
      { nombre: '15-30', valor: 102 },
    ],
  },
]

export const datosIconosDetallados: ChartDataType[] = [
  {
    nombre: 'ESTABLECIMIENTOS DE SALUD',
    datos: [
      { nombre: '2011', valor: 78 },
      { nombre: '2015', valor: 98 },
      { nombre: '2015', valor: 98 },
    ],
  },
  {
    nombre: 'NÚMERO UNIDADES EDUCATIVA',
    datos: [
      { nombre: '2011', valor: 58 },
      { nombre: '2015', valor: 28 },
    ],
  },
]

export const datosTabla = [
  { nombre: 'Valor A', valor: 'Descripcion' },
  { nombre: 'Valor B', valor: 'Descripcion' },
  { nombre: 'Valor C', valor: 'Descripcion' },
  { nombre: 'Valor D', valor: 'Descripcion' },
]

export const datosAutoridades = [
  {
    nombre: 'MAS',
    datos: [
      {
        autoridad: [
          { nombre: 'Nombre', valor: 'A' },
          { nombre: 'Cargo', valor: 'Alcalde' },
          { nombre: 'Genero', valor: 'F' },
        ],
      },
      {
        autoridad: [
          { nombre: 'Nombre', valor: 'B' },
          { nombre: 'Cargo', valor: 'Concejal' },
          { nombre: 'Genero', valor: 'M' },
        ],
      },
      {
        autoridad: [
          { nombre: 'Nombre', valor: 'C' },
          { nombre: 'Cargo', valor: 'Secretario' },
          { nombre: 'Genero', valor: 'F' },
        ],
      },
    ],
  },
  {
    nombre: 'SUMATE',
    datos: [
      {
        autoridad: [
          { nombre: 'Nombre', valor: 'B' },
          { nombre: 'Cargo', valor: 'Concejal' },
          { nombre: 'Genero', valor: 'M' },
        ],
      },
      {
        autoridad: [
          { nombre: 'Nombre', valor: 'C' },
          { nombre: 'Cargo', valor: 'Secretario' },
          { nombre: 'Genero', valor: 'F' },
        ],
      },
    ],
  },
  {
    nombre: 'OTRO',
    datos: [
      {
        autoridad: [
          { nombre: 'Nombre', valor: 'B' },
          { nombre: 'Cargo', valor: 'Concejal' },
          { nombre: 'Genero', valor: 'M' },
        ],
      },
      {
        autoridad: [
          { nombre: 'Nombre', valor: 'C' },
          { nombre: 'Cargo', valor: 'Secretario' },
          { nombre: 'Genero', valor: 'F' },
        ],
      },
      {
        autoridad: [
          { nombre: 'Nombre', valor: 'A' },
          { nombre: 'Cargo', valor: 'Alcalde' },
          { nombre: 'Genero', valor: 'F' },
        ],
      },
    ],
  },
]

export const datosDispersión: CoordenadasType[] = [
  {
    entidad: 'A',
    coordenadas: [5, 60],
  },
  {
    entidad: 'B',
    coordenadas: [7, 71],
  },
  {
    entidad: 'C',
    coordenadas: [4, 50],
  },
  {
    entidad: 'D',
    coordenadas: [6, 40],
  },
  {
    entidad: 'E',
    coordenadas: [8, 35],
  },
]
