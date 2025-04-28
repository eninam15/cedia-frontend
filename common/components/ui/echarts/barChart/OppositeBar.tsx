import { FC, useEffect } from 'react'
import {
  init,
  EChartsOption,
  DefaultLabelFormatterCallbackParams,
} from 'echarts'
import { Box } from '@mui/material'
import {
  ChartDataType,
  datosMuestraBarrasOpuestas,
} from '../../../../../modules/admin/graficos/types/graficosType'
import { useThemeContext } from '../../../../../context/ui/ThemeContext'
import { sorted } from 'zxcvbn-typescript/lib/matching/support'

interface OppositeBarChartType {
  id: string
  titulo?: string
  subTitulo?: string
  datos?: ChartDataType[]

  muestraAgrupada?: Boolean
}

const OppositeBarChart: FC<OppositeBarChartType> = ({
  id,
  titulo,
  subTitulo,
  datos,
  muestraAgrupada = false,
}) => {
  const { themeMode } = useThemeContext()

  if (muestraAgrupada) {
    datos = datosMuestraBarrasOpuestas
  }

  const option: EChartsOption =
    (datos && {
      backgroundColor: 'transparent',

      title: {
        text: muestraAgrupada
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

      legend: { bottom: 0, textStyle: { fontSize: 10 } },

      barGap: '5%',

      xAxis: {
        type: 'value',
        show: true,
        nameLocation: 'middle',
        nameGap: 20,
        nameTextStyle: {
          align: 'center',
          fontSize: 10,
          fontWeight: 500,
        },
        axisLabel: {
          formatter: (value: number) => `${Math.abs(value)}`,
        },
      },

      yAxis: {
        type: 'category',
        data:
          datos && datos.length > 0
            ? datos[0].datos.map((dato) => dato.nombre)
            : [],
        axisLabel: {
          fontSize: 9,
          formatter: (params: string) => params.split(' ').join('\n'),
        },
        axisLine: {
          show: datos?.length ? true : false,
        },
      },
      series: [
        ...(datos?.map((serie, index) => ({
          name: serie?.nombre,
          stack: Math.floor(index / 2) + '',
          type: 'bar' as const,
          data: serie?.datos?.map((item) => ({
            value: index % 2 == 0 ? -item.valor : item.valor,
          })),
          label: {
            show: true,
            position: 'inside' as const,
            color: '#000',
            fontSize: 10,
            formatter: (params: DefaultLabelFormatterCallbackParams) => {
              const value = params.value as number
              return `${Math.abs(value)}`
            },
          },
        })) || []),
      ],

      graphic:
        datos?.length === 0
          ? [
              {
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
            ]
          : [],
    }) ||
    {}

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

export default OppositeBarChart
