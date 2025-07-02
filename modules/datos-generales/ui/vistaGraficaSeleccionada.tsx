import { Card } from '@mui/material'
import { ChartDataType } from '../../../common/types/graficoType'
import { mapaGraficos } from '../types/selectorDinamico'
import IndicatorIconChart from '../../../common/components/ui/echarts/iconChart/IndicatorIconChart'

export interface Props {
  id: string
  codigoGrafica: string
  datos?: ChartDataType[]
  titulo?: string
  subTitulo?: string
  muestra?: boolean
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
