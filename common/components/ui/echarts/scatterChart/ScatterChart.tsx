import { FC, useEffect } from 'react'
import {
  DefaultLabelFormatterCallbackParams,
  EChartsOption,
  init,
} from 'echarts'
import { Box } from '@mui/material'
import { useThemeContext } from '../../../../../context/ui/ThemeContext'
import { datosDispersión } from '../datosMuestra/datosMuestraGraficos'

export interface CoordenadasType {
  entidad: string
  coordenadas: [number, number]
}

interface ScatterChartType {
  id: string
  datos?: CoordenadasType[]
  titulo?: string
  subTitulo?: string
  muestra?: boolean
  itemA?: string
  itemB?: string
}

const ScatterChart: FC<ScatterChartType> = ({
  id,
  datos,
  titulo = 'GRAFICO DE DISPERSION',
  subTitulo,
  itemA = 'itemA',
  itemB = 'itemB',
  muestra = false,
}) => {
  if (muestra) {
    datos = datosDispersión
  }
  const { themeMode } = useThemeContext()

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
              fontSize: 14,
              fontWeight: 'bold',
            },
          },
          grid: {
            left: '3%',
            right: '7%',
            bottom: '7%',
            containLabel: true,
          },
          xAxis: {
            type: 'value',
            scale: true,
            axisLine: {
              show: datos ? true : false,
            },
          },

          yAxis: {
            type: 'value',
            scale: true,
            axisLine: {
              show: datos ? true : false,
            },
          },

          tooltip: {
            trigger: 'item',
            borderRadius: 6,
            formatter: (params: any) => {
              const data = params as DefaultLabelFormatterCallbackParams
              const value = data.value
              const x = value?.toString().split(',')[0]
              const y = value?.toString().split(',')[1]
              return `
        <div>
          <div style="font-weight: bold; font-size: 14px; margin-bottom: 4px;">${data.name}</div>
          <div>${itemA}:${x}</div>
          <div>${itemB}:${y}</div>
        </div>
      `
            },
          },

          legend: {
            data: [itemA, itemB],
            left: 'center',
          },
          series: {
            name: titulo,
            type: 'scatter',
            symbolSize: 10,
            data: datos?.map((item) => ({
              value: item.coordenadas,
              name: item.entidad,
            })),
            markPoint: {
              label: {
                color: '#fff',
              },
              itemStyle: {
                color: 'darkcyan',
              },
              data: [
                {
                  type: 'max',
                  name: 'Máximo X',
                  valueDim: 'x',
                },
                { type: 'max', name: 'Máximo Y', valueDim: 'y' },
              ],
            },
          },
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

export default ScatterChart
