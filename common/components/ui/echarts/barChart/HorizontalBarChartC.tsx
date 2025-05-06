import { FC, useEffect } from 'react'
import { init, EChartsOption } from 'echarts'
import { Box } from '@mui/material'
import { ChartDataType } from '../../../../types/graficoType'
import {
  datosMuestraAgrupado,
  datosMuestraSimple,
} from '../datosMuestra/datosMuestraGraficos'
import { useThemeContext } from '../../../../../context/ui/ThemeContext'

interface HorizontalBarChartType {
  id: string
  titulo?: string
  subTitulo?: string
  datos?: ChartDataType[]
  muestra?: Boolean
  muestraAgrupada?: Boolean
  tendencia?: Boolean
  stack?: Boolean
}

const HorizontalBarChart: FC<HorizontalBarChartType> = ({
  id,
  titulo,
  subTitulo,
  datos,
  muestra = false,
  muestraAgrupada = false,
  tendencia = false,
  stack = false,
}) => {
  const { themeMode } = useThemeContext()

  if (muestra) {
    datos = datosMuestraSimple
  }
  if (muestraAgrupada) {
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
            text:
              muestra || muestraAgrupada
                ? 'GRAFICO DE BARRAS HORIZONTAL'
                : titulo?.toUpperCase(),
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
            axisPointer: {
              type: 'shadow',
            },
          },

          grid: {
            left: '3%',
            right: '4%',
            bottom: '10%',
            containLabel: true,
          },

          legend: { bottom: 0 },

          barCategoryGap: '20%',
          barGap: '10%',

          xAxis: {
            show: true,
            name: muestra || muestraAgrupada ? 'Cantidad' : '',
            nameLocation: 'middle',
            type: 'value',
            nameGap: 30,
            nameTextStyle: {
              align: 'center',
              fontSize: 12,
              fontWeight: 500,
            },
          },
          yAxis: {
            type: 'category',
            data: datos[0].datos.map((dato) => dato.nombre),
            axisLabel: {
              fontSize: 9,
              formatter: (params: string) => params.split(' ').join('\n'),
            },
          },

          series: [
            ...(datos?.map((serie) => ({
              name: serie?.nombre,
              stack: stack ? 'total' : serie.nombre,
              type: 'bar' as const,
              data: serie?.datos?.map((item) => ({
                value: item.valor,
              })),
              showBackground: true,
              backgroundStyle: {
                color: 'rgba(135, 26, 26, 0.2)',
              },
              label: {
                show: true,
                position: 'inside' as const,
                color: '#000',
                fontSize: 10,
              },
            })) || []),

            ...(tendencia && datos.length === 1
              ? [
                  {
                    type: 'line' as const,
                    smooth: true,
                    color: '#cc0007',
                    tooltip: { show: false },
                    data: datos[0].datos.map((dato) => dato.valor),
                  },
                ]
              : []),
          ],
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
  }, [option])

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

export default HorizontalBarChart
