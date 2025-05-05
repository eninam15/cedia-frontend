import { FC, useEffect } from 'react'
import { EChartsOption, init } from 'echarts'

import { Box } from '@mui/material'

import { useThemeContext } from '../../../../../context/ui/ThemeContext'
import { ChartDataType } from '../../../../types/graficoType'
import { datosMuestraAgrupado } from '../datosMuestra/datosMuestraGraficos'

interface ChartLineProps {
  id: string
  titulo?: string
  subTitulo?: string
  datos?: ChartDataType[]
  muestra?: Boolean
}

const LineStackedChart: FC<ChartLineProps> = ({
  id,
  titulo = 'GRAFICO DE LINEAS AGRUPADAS',
  subTitulo,
  datos,
  muestra = false,
}) => {
  const { themeMode } = useThemeContext()

  if (muestra) {
    datos = datosMuestraAgrupado
  }

  const option: EChartsOption =
    !datos || datos?.length == 0
      ? {
          backgroundColor: 'transparent',
          graphic: {
            type: 'text',
            left: 'center',
            top: 'center',
            style: {
              text: 'No hay datos disponibles',
              fontSize: 20,
              fontWeight: 'bold',
              fill: '#999',
            },
          },
        }
      : {
          backgroundColor: 'transparent',

          title: {
            text: titulo.toUpperCase(),
            subtext: subTitulo,
            left: 'center',
            textStyle: {
              fontSize: 14,
              fontWeight: 600,
            },
          },
          toolbox: {
            show: true,
            feature: {
              saveAsImage: { show: true, title: 'Guardar imagen' },
            },
          },
          tooltip: {
            trigger: 'axis',
          },
          grid: {
            left: '1%',
            right: '4%',
            bottom: '4%',
            containLabel: true,
          },
          legend: {
            bottom: 0,
          },
          xAxis: {
            type: 'category',
            data: datos[0].datos.map((dato) =>
              dato.nombre.split(' ').join('\n')
            ),
            boundaryGap: false,
            nameLocation: 'middle',

            axisLabel: {
              fontSize: 12,
              interval: 0,
              lineHeight: 14,
            },
          },

          yAxis: {
            type: 'value',
          },

          series: datos?.map((serie) => ({
            name: serie.nombre,
            type: 'line',
            stack: 'total',
            data: serie.datos.map((item) => item.valor),
          })),
        }

  useEffect(() => {
    const chartDom = document.getElementById(id)
    if (chartDom) {
      const myChart = init(chartDom, themeMode.toString())
      myChart.setOption(option)

      const resizeObserver = new ResizeObserver(() => {
        myChart.resize()
      })
      resizeObserver.observe(chartDom)

      return () => {
        resizeObserver.unobserve(chartDom)
        myChart.dispose()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [option, themeMode])

  return (
    <Box
      id={id}
      bgcolor="background.paper"
      sx={{
        p: 1,
        width: '100%',
        height: '100%',
        minHeight: '400px',
      }}
    />
  )
}

export default LineStackedChart
