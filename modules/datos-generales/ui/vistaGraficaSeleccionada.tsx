import { Card } from '@mui/material'
import { ChartDataType } from '../../../common/types/graficoType'
import IndicatorIconChart from '../../../common/components/ui/echarts/iconChart/IndicatorIconChart'
import LineStackedChart from '../../../common/components/ui/echarts/linealChart/LineChart'
import PieDoughnutChart from '../../../common/components/ui/echarts/pieChart/PieDoughnutChart'
import DetailedIconChart from '../../../common/components/ui/echarts/iconChart/DetailedIconChart'
import OppositeBarChart from '../../../common/components/ui/echarts/barChart/OppositeBar'
import GroupedBarChart from '../../../common/components/ui/echarts/barChart/GroupedBar'
import HorizontalBarChart from '../../../common/components/ui/echarts/barChart/HorizontalBarChartC'
import VerticalBarChart from '../../../common/components/ui/echarts/barChart/VerticalBarChart'
import GaugeChart from '../../../common/components/ui/echarts/gauge/GaugeChart'

export interface Props {
  id: string
  codigoGrafica: string
  datos?: ChartDataType[]
  titulo?: string
  subTitulo?: string
  muestra?: boolean
}
export const tiposGrafico = {
  GBV: 'GBV',
  GBH: 'GBH',
  GBA: 'GBA',
  GBO: 'GBO',
  GCP: 'GCP',
  GMP: 'GMP',
  GIP: 'GIP',
  GID: 'GID',
  GLT: 'GLT',
  GDD: 'GDD',
}

export const mapaGraficos = {
  [tiposGrafico.GBV]: VerticalBarChart,
  [tiposGrafico.GBH]: HorizontalBarChart,
  [tiposGrafico.GBA]: GroupedBarChart,
  [tiposGrafico.GBO]: OppositeBarChart,
  [tiposGrafico.GMP]: GaugeChart,
  [tiposGrafico.GCP]: PieDoughnutChart,
  [tiposGrafico.GID]: DetailedIconChart,
  [tiposGrafico.GLT]: LineStackedChart,
}

const VistaGraficaSelecionada: React.FC<Props> = ({
  id,
  codigoGrafica,
  datos,
  titulo,
  subTitulo,
  muestra = false,
}) => {
  const GraficaComponente = mapaGraficos[codigoGrafica]
  if (!GraficaComponente) {
    if (datos?.length === 1 && datos[0].datos.length) {
      return (
        <IndicatorIconChart
          id={`${id}-grafico-${codigoGrafica}-${titulo}`}
          titulo={titulo}
          subTitulo={subTitulo}
          valor={datos[0].datos[0].valor}
          muestra={muestra}
        />
      )
    }
    return <Card>No se encontro el grafico.</Card>
  }
  return (
    <Card>
      <GraficaComponente
        id={`${id}-grafico-${codigoGrafica}-${titulo}`}
        titulo={titulo}
        subTitulo={subTitulo}
        datos={datos}
        //tendencia
        stack
        labelY="valores"
        muestra={muestra}
      />
    </Card>
  )
}

export default VistaGraficaSelecionada
