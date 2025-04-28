import { FC, useEffect, useRef, useState, useLayoutEffect } from 'react'
import { init } from 'echarts'
import { Box, Typography } from '@mui/material'
import { useThemeContext } from '../../../../../context/ui/ThemeContext'

interface ChartData {
  nombre: string
  valor: number
  color: string
}

interface Departamento {
  name: string
  data: ChartData[]
}

interface Subsector {
  subsector: string
  departamentos: Departamento[]
}

interface ChartScatterProps {
  id: string
  data: Subsector[]
  title: string
  subTitle: string
}

const ScatterChart: FC<ChartScatterProps> = ({ id, data, title, subTitle }) => {
  const scatterData: {
    value: [number, number]
    entidad: string
    items?: [string, string]
  }[] = []
  const { themeMode } = useThemeContext()
  const subsectorNames = data.map((subsector) => subsector.subsector)

  if (data.length === 1) {
    const subsector = data[0]
    subsector.departamentos?.forEach((departamento) => {
      departamento.data?.forEach((item) => {
        scatterData.push({
          value: [0, item.valor],
          entidad: `${departamento.name} - ${item.nombre}`,
        })
      })
    })
  } else if (data.length >= 2) {
    const subsectorA = data[0]
    const subsectorB = data[1]

    subsectorA.departamentos?.forEach((deptA) => {
      const matchingDept = subsectorB.departamentos?.find(
        (deptB) => deptB.name === deptA.name
      )
      if (!matchingDept) return

      deptA.data?.forEach((dataA) => {
        const matchingDataB = matchingDept.data?.find(
          (d) => d.nombre !== dataA.nombre
        )
        if (matchingDataB) {
          const valorA = Number(dataA.valor)
          const valorB = Number(matchingDataB.valor)

          scatterData.push({
            value: [
              isNaN(valorA) ? 0 : parseFloat(valorA.toFixed(2)),
              isNaN(valorB) ? 0 : parseFloat(valorB.toFixed(2)),
            ],
            entidad: deptA.name,
            items: [dataA.nombre, matchingDataB.nombre],
          })
        }
      })
    })
  }

  const option: echarts.EChartsOption = {
    title: {
      text: title,
      subtext: subTitle,
      left: 'center',
      top: '2%',
      textStyle: {
        fontSize: 14,
        fontWeight: 'bold',
      },
    },
    xAxis: {
      type: 'value',
      name: data.length === 1 ? 'Valor' : subsectorNames[0] || 'Subsector X',
      nameTextStyle: {
        fontSize: 12,
        fontWeight: 'bold',
      },
    },
    yAxis: {
      type: 'value',
      name: data.length === 1 ? '' : subsectorNames[1] || 'Subsector Y',
      nameTextStyle: {
        fontSize: 12,
        fontWeight: 'bold',
      },
    },
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        const { value, data } = params
        if (data.items) {
          return `
        <strong>${data.entidad}</strong><br/>
        ${data.items[0]}: ${value[0]}<br/>
        ${data.items[1]}: ${value[1]}
      `
        } else {
          return `
        <strong>${data.entidad}</strong><br/>
        Valor: ${value[1]}
      `
        }
      },
      borderRadius: 6,
      padding: 10,
    },

    series: [
      {
        type: 'scatter',
        symbolSize: 15,
        data: scatterData,
      },
    ],
    // backgroundColor: 'white',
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
