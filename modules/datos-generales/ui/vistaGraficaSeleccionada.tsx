import { Card } from '@mui/material'
import VerticalBarChart from '../../../common/components/ui/echarts/barChart/VerticalBarChart'
import HorizontalBarChart from '../../../common/components/ui/echarts/barChart/HorizontalBarChartC'
import GroupedBarChart from '../../../common/components/ui/echarts/barChart/GroupedBar'
import OppositeBarChart from '../../../common/components/ui/echarts/barChart/OppositeBar'
import PieDoughnutChart from '../../../common/components/ui/echarts/pieChart/PieDoughnutChart'
import GaugeChart from '../../../common/components/ui/echarts/gauge/GaugeChart'
import IndicatorIconChart from '../../../common/components/ui/echarts/iconChart/IndicatorIconChart'
import DetailedIconChart from '../../../common/components/ui/echarts/iconChart/DetailedIconChart'
import LineStackedChart from '../../../common/components/ui/echarts/linealChart/LineChart'
import ScatterChart, { CoordenadasType } from '../../../common/components/ui/echarts/scatterChart/ScatterChart'
import { ChartDataType } from '../../../common/types/graficoType'
import React from 'react'

export interface Props {
    graficaSeleccionada: string
    datos?: ChartDataType[]
    datosPastel?: ChartDataType // este hay que revidasarlo o cambiar de tipo de datos para uniformizar
    datosDispersion?: CoordenadasType[]
    valor?: number
    itemA?: string
    itemB?: string
    titulo?: string
    subTitulo?: string
    muestra?: boolean
}

const VistaGraficaSeleccionada: React.FC<Props> = ({ graficaSeleccionada, datos, datosPastel, valor, datosDispersion, itemA, itemB, titulo, subTitulo, muestra = true }: Props) => {
    const grafica = (
        <>
            {graficaSeleccionada === 'GBV' && (
                <VerticalBarChart
                    id="vertical-bar-chart"
                    titulo={titulo}
                    subTitulo={subTitulo}
                    labelY="Valores"
                    tendencia
                    stack
                    datos={datos}
                    muestra={muestra}
                />
            )}
            {graficaSeleccionada === 'GBH' && (
                <HorizontalBarChart
                    id="horizontal-bar-chart"
                    titulo={titulo}
                    subTitulo={subTitulo}
                    stack
                    tendencia
                    datos={datos}
                    muestra={muestra}
                />
            )}
            {graficaSeleccionada === 'GBA' && (
                <GroupedBarChart
                    id="category-bar-chart"
                    muestraAgrupada={muestra}
                    titulo={titulo}
                    subTitulo={subTitulo}
                    datos={datos}
                />
            )}
            {graficaSeleccionada === 'GBO' && (
                <OppositeBarChart
                    id="opposite-bar-chart"
                    titulo={titulo}
                    subTitulo={subTitulo}
                    datos={datos}
                    muestraAgrupada={muestra}
                />
            )}
            {graficaSeleccionada === 'GDP' && (
                <PieDoughnutChart
                    id="pie-chart"
                    titulo={titulo}
                    subTitulo={subTitulo}
                    datos={datosPastel}
                    muestra={muestra}
                />
            )}
            {graficaSeleccionada === 'GIC' && (
                <GaugeChart
                    id="gauge-chart"
                    titulo={titulo}
                    subTitulo={subTitulo}
                    datos={datos}
                    muestra={muestra}
                />
            )}
            {graficaSeleccionada === 'GIN' && (
                <Card sx={{ width: '100%', height: "65vh" }}>
                    <IndicatorIconChart
                        id="indicator-icon-chart"
                        titulo={titulo}
                        subTitulo={subTitulo}
                        valor={valor}
                        muestra={muestra}
                    />
                </Card>
            )}
            {graficaSeleccionada === 'GID' && (
                <DetailedIconChart
                    id="detailed-icon-chart"
                    titulo={titulo}
                    subTitulo={subTitulo}
                    datos={datos}
                    muestra={muestra}
                />
            )}
            {graficaSeleccionada === 'GLS' && (
                <LineStackedChart
                    id={'line-scatter-chart'}
                    titulo={titulo}
                    subTitulo={subTitulo}
                    datos={datos}
                    muestra={muestra}
                />
            )}
            {graficaSeleccionada === 'GDD' && (
                <ScatterChart
                    id="scatter-chart"
                    itemA={itemA}
                    itemB={itemB}
                    titulo={titulo}
                    subTitulo={subTitulo}
                    datos={datosDispersion}
                    muestra={muestra}
                />
            )}
        </>
    )

    return (
        <Card>
            {grafica}
        </Card>)

}

export default VistaGraficaSeleccionada