import { NextPage } from 'next'
import { LayoutUser } from '../../common/components/layouts'
import { siteName } from '../../common/utils'
import { ChartDataType, SkaterChart } from '../../common/types/graficoType'
import PieDoughnutChart from '../../common/components/ui/echarts/pieChart/PieDoughnutChart'
import { Card, Grid } from '@mui/material'
import ScatterChart from '../../common/components/ui/echarts/scatterChart/ScatterChart'
import VerticalBarChart from '../../common/components/ui/echarts/barChart/VerticalBarChart'
import HorizontalBarChart from '../../common/components/ui/echarts/barChart/HorizontalBarChartC'
import GroupedBarChart from '../../common/components/ui/echarts/barChart/GroupedBar'
import OppositeBarChart from '../../common/components/ui/echarts/barChart/OppositeBar'
import IndicatorIconChart from '../../common/components/ui/echarts/iconChart/IndicatorIconChart'
import DetailedIconChart from '../../common/components/ui/echarts/iconChart/DetailedIconChart'
import { coloresParaGraficos } from '../../config'
import GaugeChart from '../../common/components/ui/echarts/gauge/GaugeChart'
import InformacionGeneral from '../../common/components/ui/tables/InformacionGeneral'
import LineStackedChart from '../../common/components/ui/echarts/linealChart/LineChart'

const Sector: NextPage = () => {
  const datosAgrupados1: ChartDataType[] = [
    {
      nombre: '2011',
      datos: [
        { nombre: 'Bolivia', valor: 7203 },
        { nombre: 'Indonesia', valor: 5489 },
        { nombre: 'USA', valor: 9034 },
      ],
    },
    {
      nombre: '2012',
      datos: [
        { nombre: 'Bolivia', valor: 5803 },
        { nombre: 'Indonesia', valor: 2549 },
        { nombre: 'USA', valor: 2504 },
      ],
    },
    {
      nombre: '2013',
      datos: [
        { nombre: 'Bolivia', valor: 8203 },
        { nombre: 'Indonesia', valor: 5189 },
        { nombre: 'USA', valor: 12034 },
      ],
    },
    {
      nombre: '2014',
      datos: [
        { nombre: 'Bolivia', valor: 9293 },
        { nombre: 'Indonesia', valor: 5489 },
        { nombre: 'USA', valor: 8034 },
      ],
    },
  ]

  const datosAgrupados: ChartDataType[] = [
    {
      nombre: 'Presupuesto Vigente',
      datos: [
        { nombre: 'Actividades Adulto Mayor', valor: 500830 },
        {
          nombre: 'Alimentación Escolar',
          valor: 2499900,
        },
        { nombre: 'Guardería', valor: 1364442 },
        {
          nombre: 'Infancia y niñez.',
          valor: 1128231,
        },
        { nombre: 'Internado', valor: 1080730 },
        { nombre: 'Nutri Bebé', valor: 1274569 },
        { nombre: 'Parques Infantiles', valor: 1874727 },
        { nombre: 'Transporte Escolar', valor: 1107610 },
      ],
    },
    {
      nombre: 'Presupuesto Ejecutado',
      datos: [
        {
          nombre: 'Actividades Adulto Mayor',
          valor: 990460,
        },
        {
          nombre: 'Alimentación Escolar',
          valor: 2347744,
        },
        { nombre: 'Guardería', valor: 1318982 },
        {
          nombre: 'Infancia, niñez y adolescencia.',
          valor: 2076597,
        },
        { nombre: 'Internado', valor: 1078183 },
        { nombre: 'Nutri Bebé', valor: 2272339 },
        { nombre: 'Parques Infantiles', valor: 2854520 },
        { nombre: 'Transporte Escolar', valor: 2039628.8 },
      ],
    },
    {
      nombre: 'Presupuesto Real',
      datos: [
        {
          nombre: 'Actividades Adulto Mayor',
          valor: 400090,
        },
        {
          nombre: 'Alimentación Escolar',
          valor: 2000940,
        },
        { nombre: 'Guardería', valor: 1000982 },
        {
          nombre: 'Infancia y niñez',
          valor: 1000997,
        },
        { nombre: 'Internado', valor: 1000983.9 },
        { nombre: 'Nutri Bebé', valor: 1000939 },
        { nombre: 'Parques Infantiles', valor: 1000921.79 },
        { nombre: 'Transporte Escolar', valor: 1000928.8 },
      ],
    },
  ]

  const datosIconos: ChartDataType[] = [
    {
      nombre: 'ESTABLECIMIENTOS DE SALUD SUBSECTOR PÚBLICO',
      datos: [
        { nombre: '2011', valor: 7203 },
        { nombre: '2013', valor: 5489 },
        { nombre: '2015', valor: 9034 },
        { nombre: '2015', valor: 9034 },
      ],
    },
    {
      nombre: 'NÚMERO UNIDADES EDUCATIVA',
      datos: [
        { nombre: '2011', valor: 5803 },
        { nombre: '2013', valor: 2549 },
        { nombre: '2015', valor: 2504 },
      ],
    },
  ]

  const datosGenerales = [
    { nombre: 'categoria', valor: " 'C'" },
    { nombre: 'poblacionAnterior', valor: ' 12345' },
    { nombre: 'poblacionProyectada', valor: ' 23456' },
    { nombre: 'varPoblacion', valor: ' 12' },
    { nombre: 'superficie', valor: ' 476' },
    { nombre: 'carta', valor: ' true' },
  ]

  const datosAutoridadPrincipal = {
    nombre: 'Organo Legislativo',
    datos: [
      { nombre: 'Nombre', valor: 'A' },
      { nombre: 'Cargo', valor: 'Alcalde' },
      { nombre: 'Genero', valor: 'F' },
    ],
  }

  const datosAutoridades = [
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

  const datosDispersión: any[] = [
    {
      entidad: '1101 La Paz',
      coordenadas: [5, 60],
    },
    {
      entidad: '1102 El Alto',
      coordenadas: [7, 71],
    },
    {
      entidad: '1103 Oruro',
      coordenadas: [4, 50],
    },
    {
      entidad: '1104 Cochabamba',
      coordenadas: [6, 40],
    },
    {
      entidad: '1105 Santa Cruz',
      coordenadas: [8, 35],
    },
    {
      entidad: '1106 Sucre',
      coordenadas: [3, 67],
    },
    {
      entidad: '1107 Potosí',
      coordenadas: [4, 55],
    },
    {
      entidad: '1108 Tarija',
      coordenadas: [2, 80],
    },
    {
      entidad: '1109 Beni',
      coordenadas: [3, 30],
    },
    {
      entidad: '1110 Pando',
      coordenadas: [2, 50],
    },
  ]

  const datosReloj = [
    {
      nombre: '2010',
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
  ]

  return (
    <LayoutUser title={`Variables - ${siteName()}`}>
      <Grid container p={2}>
        <Card sx={{ width: '50%' }}>
          <VerticalBarChart
            id="vertical-bar-chart"
            titulo="Gráfico de Barras Verticales"
            subTitulo="Comparación de categorías"
            labelX="Categorías"
            labelY="Valores"
            // datos={datosAgrupados}
            tendencia
            stack
            muestraAgrupada
            // muestra
            // colores={coloresParaGraficos}
          />
        </Card>

        <Card sx={{ width: '50%' }}>
          <HorizontalBarChart
            id="horizontal-bar-chart"
            titulo="Gráfico de Barras Horizontales"
            subTitulo="Distribución por grupo"
            datos={datosAgrupados}
            stack
            tendencia
            // muestra
            // muestraAgrupada
          />
        </Card>

        <Card sx={{ width: '50%' }}>
          <GroupedBarChart
            id="category-bar-chart"
            titulo="Gráfico de Categorías"
            subTitulo="Agrupación de datos por categoría"
            // datos={datosAgrupados1}
            muestraAgrupada
          />
        </Card>

        <Card sx={{ width: '50%' }}>
          <OppositeBarChart
            id="opposite-bar-chart"
            titulo="Gráfico de Barras Opuestas"
            subTitulo="Comparación entre dos grupos opuestos"
            datos={datosAgrupados1}
            muestraAgrupada
          />
        </Card>

        <Card sx={{ width: '50%' }}>
          <PieDoughnutChart
            id="pie-chart"
            titulo="Gráfico Circular"
            subTitulo="Distribución porcentual"
            // datos={datosAgrupados[0]}
            muestra
          />
        </Card>

        <Card sx={{ width: '50%' }}>
          <GaugeChart
            id="gauge-chart"
            titulo="Gráfico de Indicador Circular"
            subTitulo="Nivel de cumplimiento"
            // datos={datosReloj}
            muestra
          />
        </Card>

        <Card sx={{ width: '50%' }}>
          <IndicatorIconChart
            id="indicator-icon-chart"
            titulo="Indicador Numérico"
            subTitulo="Valor destacado"
            valor={5}
            muestra
          />
        </Card>

        <Card sx={{ width: '50%' }}>
          <DetailedIconChart
            id="detailed-icon-chart"
            titulo="Indicadores Detallados"
            subTitulo="Valores con iconos representativos"
            // datos={datosIconos}
            muestra
          />
        </Card>
        <Card sx={{ width: '100%' }}>
          <LineStackedChart
            id={'line-scatter-chart'}
            titulo="Gráfico de Lineas"
            subTitulo="Valores con iconos representativos"
            datos={datosAgrupados1}
            muestra
          />
        </Card>
        <Card sx={{ width: '100%' }}>
          <ScatterChart
            id="scatter-chart"
            itemA="Pres. Ejecutado"
            itemB="Discapacidad"
            // titulo="Gráfico de Dispersión"
            // subTitulo="Relación entre variables"
            datos={datosDispersión}
            muestra
          />
        </Card>

        <Card sx={{ width: '100%' }}>
          <InformacionGeneral
            id="informacion-general"
            entidad="1303 - Gobierno Autónomo Municipal de Sipe Sipe"
            colorPrimario="#9a99"
            colorTerciario="#9a99"
            datosGenerales={datosGenerales}
            datosAutoridadPrincipal={datosAutoridadPrincipal}
            datosAutoridades={datosAutoridades}
          />
        </Card>
      </Grid>
    </LayoutUser>
  )
}
export default Sector
