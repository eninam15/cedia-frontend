import { FC, useEffect } from 'react'
import { init, EChartsOption } from 'echarts'
import { Box, useMediaQuery, useTheme } from '@mui/material'
import { useThemeContext } from '../../../../../context/ui/ThemeContext'
import { ChartDataType } from '../../../../types/graficoType'
import {
  datosMuestraAgrupado,
  datosMuestraSimple,
} from '../datosMuestra/datosMuestraGraficos'
import { coloresParaGraficos } from '../../../../../config'

interface VerticalBarChartType {
  id: string
  datos?: ChartDataType[]
  titulo?: string
  subTitulo?: string
  labelY?: string
  muestra?: Boolean
  muestraAgrupada?: Boolean
  tendencia?: Boolean
  stack?: Boolean
  colores?: Boolean
}

const VerticalBarChart: FC<VerticalBarChartType> = ({
  id,
  datos,
  titulo,
  subTitulo,
  tendencia = false,
  muestra = false,
  muestraAgrupada = false,
  stack = false,
  colores,
}) => {
  const { themeMode } = useThemeContext()
  const theme = useTheme()
  const xs = useMediaQuery(theme.breakpoints.only('xs'))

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
                ? 'GRAFICO DE BARRAS VERTICAL'
                : titulo?.toUpperCase(),
            subtext: subTitulo,
            left: 'center',
            textStyle: {
              fontSize: 12,
              fontWeight: 600,
            },
          },
          barCategoryGap: '20%',
          barGap: '10%',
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

          xAxis: {
            type: 'category',
            name: muestra || muestraAgrupada ? 'Categorias' : '',
            data: datos[0].datos.map((dato) => dato.nombre),
            nameLocation: 'middle',
            nameGap: 30,
            nameTextStyle: {
              align: 'center',
              fontSize: 14,
              fontWeight: 500,
            },
            axisLabel: {
              fontSize: 9,
              formatter: (params: string) =>
                xs
                  ? params
                      .split(' ')
                      .map((palabra) => palabra.slice(0, 4))
                      .join('\n')
                  : params.split(' ').join('\n'),
            },
          },

          yAxis: {
            type: 'value',
            name: muestra || muestraAgrupada ? 'Cantidad' : '',
            nameLocation: 'middle',
            nameGap: 30,
            position: 'left',
            nameRotate: 90,
            nameTextStyle: {
              fontSize: 12,
              fontWeight: 500,
            },
          },
          grid: {
            left: '20',
            right: '15',
            bottom: '30',
            containLabel: true,
          },
          series: [
            ...(datos?.map((serie) => ({
              name: serie?.nombre,
              type: 'bar' as const,
              stack: stack ? 'total' : serie.nombre,
              data: serie?.datos?.map((dato, index) => ({
                value: dato.valor,
                itemStyle: {
                  color: colores && coloresParaGraficos[index],
                },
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
                    name: 'Línea total',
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

export default VerticalBarChart
