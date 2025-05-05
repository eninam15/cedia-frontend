import { FC, useEffect } from 'react'
import { EChartsOption, init, SeriesOption } from 'echarts'
import { Box } from '@mui/material'
import { useThemeContext } from '../../../../../context/ui/ThemeContext'
import { ChartDataType } from '../../../../types/graficoType'
import { datosMuestraReloj } from '../datosMuestra/datosMuestraGraficos'
import { coloresParaGraficos } from '../../../../../config'

interface GaugeChartProps {
  id: string
  titulo?: string
  subTitulo?: string
  muestra?: Boolean
  datos?: ChartDataType[]
}

const GaugeChart: FC<GaugeChartProps> = ({
  id,
  titulo = 'GRAFICO DE LINEAS AGRUPADAS',
  subTitulo,
  muestra = false,
  datos,
}) => {
  const { themeMode } = useThemeContext()
  const colores = coloresParaGraficos
  if (muestra) {
    datos = datosMuestraReloj
  }
  const columnas = Math.max(1, Math.min(datos?.length ?? 0, 3))

  const series = datos?.map((dato, index) => {
    return {
      title: {
        show: false,
        text: '%sssss',
        textStyle: {
          fontSize: 14,
          fontWeight: 600,
        },
      },
      type: 'gauge',
      center: [
        `${(index % columnas) * (100 / columnas) + 100 / (columnas * 2)}%`,
        `${Math.floor(index / columnas) * 50 + 50}%`,
      ],
      radius: `${75 - columnas * 10}%`,
      max: 100,
      progress: {
        show: true,
        width: 10,
      },
      axisLine: {
        lineStyle: {
          width: 10,
        },
      },
      axisTick: {
        show: false,
      },
      splitLine: {
        length: 0,
        lineStyle: {
          width: 1,
          color: '#999',
        },
      },
      axisLabel: {
        distance: 8,
        color: '#808080',
        fontSize: 10,
      },
      anchor: {
        show: true,
        showAbove: true,
        size: 5,
        itemStyle: {
          borderWidth: 3,
          borderColor: '#404040',
        },
      },
      detail: {
        show: true,
        formatter: () => {
          const detalles = dato.datos
            .map(
              (d, i) =>
                `{valores${i}|${d.nombre} : ${d.valor} (${d.porcentaje}%)}`
            )
            .join('\n')
          return `{agrupador|${dato.nombre}}\n${detalles}`
        },
        rich: (() => {
          const richStyles: Record<string, any> = {
            agrupador: {
              fontSize: 12,
              color: '#2c3e50',
              fontWeight: 'bold',
              backgroundColor: '#ecf0f1',
              padding: 4,
            },
          }
          for (let i = 0; i < dato.datos.length; i++) {
            richStyles[`valores${i}`] = {
              fontSize: 11,
              color: colores[i % colores?.length],
              fontWeight: 'bold',
              lineHeight: 20,
              backgroundColor: '#d5dbdb',
              padding: 4,
              borderRadius: 4,
            }
          }
          return richStyles
        })(),
        offsetCenter: [0, '90%'],
      },
      data: dato.datos.map((dato, index) => ({
        name: dato.nombre,
        value: dato.porcentaje,
        itemStyle: {
          color: colores[index],
        },
      })),
    }
  })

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
            text: titulo,
            subtext: subTitulo,
            left: 'center',
            top: '2%',
            textStyle: {
              fontSize: 16,
              fontWeight: 'bold',
              overflow: 'truncate',
            },
          },
          tooltip: {
            trigger: 'item',
            formatter: '{b} : {c}',
          },
          series: series as SeriesOption[],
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

export default GaugeChart
