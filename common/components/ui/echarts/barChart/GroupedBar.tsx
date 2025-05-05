import { FC, useEffect } from 'react'
import {
  init,
  EChartsOption,
  TooltipComponentFormatterCallbackParams,
  DefaultLabelFormatterCallbackParams,
} from 'echarts'
import { Box } from '@mui/material'
import { useThemeContext } from '../../../../../context/ui/ThemeContext'
import { ChartDataType } from '../../../../types/graficoType'
import { datosMuestraPorCategoria } from '../datosMuestra/datosMuestraGraficos'
import { coloresParaGraficos } from '../../../../../config'

interface categoryBarType {
  id: string
  datos?: ChartDataType[]
  titulo?: string
  subTitulo?: string
  muestraAgrupada?: Boolean
}
interface DatosTransformado {
  nombre?: string
  valor?: number
  color?: string
}

const GroupedBarChart: FC<categoryBarType> = ({
  id,
  titulo,
  subTitulo,
  datos,
  muestraAgrupada = false,
}) => {
  const { themeMode } = useThemeContext()
  let colorIndex = 0

  if (muestraAgrupada) {
    datos = datosMuestraPorCategoria
  }

  const maxLength = Math.max(
    ...(datos?.map((dato) => dato.datos?.length || 0) || [0])
  )

  const datosTransformados: DatosTransformado[][] = Array.from(
    { length: maxLength },
    (_, i) => (datos || []).map((grupo) => grupo.datos?.[i] ?? {})
  )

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
            text: muestraAgrupada
              ? 'GRAFICO DE BARRAS OPUESTAS'
              : titulo?.toUpperCase(),
            subtext: subTitulo,
            left: 'center',
            textStyle: {
              fontSize: 12,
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
            formatter: (params: TooltipComponentFormatterCallbackParams) => {
              let tooltipText = ''

              if (Array.isArray(params)) {
                tooltipText += `<div style="
        border: 1px solid #ccc;
        padding: 12px;
        color: #333;
        margin:-12px;
        font-size: 14px;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      "> <b style="color: gray;">${titulo ? titulo : 'Descripcion'}</b><br/>`
                params.forEach((item) => {
                  const data = item.data as DefaultLabelFormatterCallbackParams
                  if (data.name) {
                    tooltipText += `
          <div style="margin-bottom: 6px;">
            <span style="display:inline-block;width:10px;height:10px;background:${item.color};border-radius:50%;margin-right:6px;"></span>
            <strong>${data.name}:</strong> ${data.value}
          </div>
        `
                  }
                })
                tooltipText += '</div>'
              }
              return tooltipText
            },
          },

          grid: {
            left: '3%',
            right: '4%',
            bottom: '10%',
            containLabel: true,
          },

          xAxis: {
            type: 'value',
          },
          yAxis: {
            type: 'category',
            data: datos?.map((dato) => dato.nombre.split(' ').join('\n')),
            show: true,
          },

          series: [
            ...(datosTransformados?.map((serie) => ({
              type: 'bar' as const,
              stack: 'grupo',
              data: serie?.map((item) => {
                colorIndex++
                return {
                  name: item.nombre,
                  value: item.valor,
                  itemStyle: { color: coloresParaGraficos[colorIndex] },
                  label: {
                    show: true,
                    formatter: '{bold|{b}}\n{c}',
                    rich: {
                      bold: {
                        fontSize: 12,
                        fontWeight: 'bold' as const,
                        align: 'center' as const,
                      },
                    },
                  },
                }
              }),
              showBackground: true,
              backgroundStyle: {
                color: 'transparent',
              },
            })) || []),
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

export default GroupedBarChart
