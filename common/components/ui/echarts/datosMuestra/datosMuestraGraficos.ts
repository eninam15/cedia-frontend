import { ChartDataType } from '../../../../types/graficoType'
import { CoordenadasType } from '../scatterChart/ScatterChart'

//NOTE: Datos de ejemplo para los graficos: barras horizontales, barras verticales, pastel
// (horizontalBarChart, verticalBarChart, pieDoughnutChart)
export const datosMuestraSimple = [
  {
    nombre: 'Poblacion',
    datos: [
      { nombre: 'Lun', valor: 1397 },
      { nombre: 'Mar', valor: 1127 },
      { nombre: 'Mie', valor: 1523 },
      { nombre: 'Jue', valor: 923 },
      { nombre: 'Vie', valor: 844 },
      { nombre: 'Sab', valor: 1744 },
    ],
  },
]

//NOTE: Datos de ejemplo para los graficos: barras horizontales, barras verticales, lineal
// (horizontalBarChart, verticalBarChart, lineChart)
export const datosMuestraAgrupado: ChartDataType[] = [
  {
    nombre: '2011',
    datos: [
      { nombre: 'Lun', valor: 110 },
      { nombre: 'Mar', valor: 218 },
      { nombre: 'Mie', valor: 103 },
      { nombre: 'Jue', valor: 190 },
      { nombre: 'Vie', valor: 314 },
    ],
  },
  {
    nombre: '2012',
    datos: [
      { nombre: 'Lun', valor: 175 },
      { nombre: 'Mar', valor: 278 },
      { nombre: 'Mie', valor: 370 },
      { nombre: 'Jue', valor: 194 },
      { nombre: 'Vie', valor: 471 },
    ],
  },
  {
    nombre: 'Total',
    datos: [
      { nombre: 'Lun', valor: 285 },
      { nombre: 'Mar', valor: 596 },
      { nombre: 'Mie', valor: 473 },
      { nombre: 'Jue', valor: 384 },
      { nombre: 'Vie', valor: 785 },
    ],
  },
]

//NOTE: Datos de ejemplo para el grafico: barras agrupadas (GroupedBar)
export const datosMuestraPorCategoria: ChartDataType[] = [
  {
    nombre: 'Grupo 1',
    datos: [
      { nombre: 'A', valor: 110 },
      { nombre: 'B', valor: 218 },
      { nombre: 'C', valor: 103 },
    ],
  },
  {
    nombre: 'Grupo 2',
    datos: [
      { nombre: 'D', valor: 370 },
      { nombre: 'E', valor: 194 },
      { nombre: 'F', valor: 471 },
      { nombre: 'G', valor: 110 },
    ],
  },
]

//NOTE: Datos de ejemplo para el grafico: tacometro (gaugeChart)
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

//NOTE: Datos de ejemplo para el grafico: barras opuestas (OppositeBar)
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

//NOTE: Datos de ejemplo para el grafico: iconos detallados (DetailedIconChart)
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

//NOTE: Datos de ejemplo para el componente de tabla (tablaInformativa)
export const datosTabla = [
  { nombre: 'Valor A', valor: 'Descripcion' },
  { nombre: 'Valor B', valor: 'Descripcion' },
  { nombre: 'Valor C', valor: 'Descripcion' },
  { nombre: 'Valor D', valor: 'Descripcion' },
]

//NOTE: Datos de ejemplo para el grafico de dispercion (scatterchart)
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
