import { FC, useEffect } from 'react'
import { init, EChartsOption } from 'echarts'
import { Box } from '@mui/material'

import { useThemeContext } from '../../../../../context/ui/ThemeContext'
import { ChartDataType } from '../../../../types/graficoType'
import { datosMuestraSimple } from '../datosMuestra/datosMuestraGraficos'

interface PieDoughnutChartType {
  id: string
  titulo?: string
  subTitulo?: string
  datos?: ChartDataType
  muestra?: Boolean
}

const PieDoughnutChart: FC<PieDoughnutChartType> = ({
  id,
  titulo = 'GRAFICO DE PASTEL',
  subTitulo,
  datos,
  muestra = false,
}) => {
  const { themeMode } = useThemeContext()

  if (muestra) {
    datos = datosMuestraSimple[0]
  }
  const suma = datos?.datos.reduce((acc, dato) => acc + dato.valor, 0)

  const option: EChartsOption = !datos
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
          trigger: 'item',
        },
        grid: {
          containLabel: true,
        },
        legend: {
          bottom: 0,
        },
        series: {
          name: titulo,
          type: 'pie',
          radius: ['35%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 8,
            borderColor: themeMode == 'light' ? '#fff' : '#023d4f',
            borderWidth: 1,
          },
          label: {
            show: true,
            position: 'outside',
            fontSize: 13,
            fontWeight: 500,
            color: themeMode == 'dark' ? '#FFF' : '#404040',
            formatter: '{b}: {c} \n({d}%)',
          },

          data: datos?.datos.map((dato) => ({
            value: dato.valor,
            name: dato.nombre,
          })),
        },
        graphic: {
          type: 'text',
          left: 'center',
          top: 'center',

          style: {
            text: 'Total\n' + suma,
            fontSize: 20,
            fontWeight: 'bold',
            fill: themeMode == 'dark' ? '#FFF' : '#404040',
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

export default PieDoughnutChart
