import { Box, Grid, lighten, Typography } from '@mui/material'
import { IconoGrifo } from '../../iconos/IconoGrifo'
import { IconoPapel } from '../../iconos/IconoPapel'
import { IconoCasa } from '../../iconos/IconoCasa'
import { IconoDoctor } from '../../iconos/IconoDoctor'

interface IndicatorIconType {
  id: string
  titulo?: string
  subTitulo?: string
  muestra?: Boolean
  valor?: Number
  color?: string
}

const IndicatorIconChart = ({
  id,
  titulo = 'Grafico indicador ',
  subTitulo,
  muestra = false,
  valor,
  color = '#008b8b',
}: IndicatorIconType) => {
  if (muestra) {
    valor = 50
  }

  const rgbColor = (color: string) => {
    if (!color.startsWith('#')) {
      color = `#${color}`
    }
    const tipo = parseInt(color.slice(1), 16)
    const r = (tipo >> 16) & 255
    const g = (tipo >> 8) & 255
    const b = tipo & 255
    return `rgb(${r}, ${g}, ${b})`
  }

  const colorClaro = lighten(rgbColor(color), 0.7)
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
    >
      <>
        <Typography align="center" fontWeight="600">
          {titulo?.toUpperCase()}
        </Typography>
        <Typography align="center" fontSize="0.7rem" fontWeight="400">
          {subTitulo}
        </Typography>
        {valor ? (
          <Box
            sx={{
              width: '100%',
              height: '90%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Box
              sx={{
                width: '80px',
                height: '80px',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                backgroundColor: color,
              }}
            >
              <Box sx={{ fontSize: 25, fontWeight: 'bold', zIndex: 2 }}>
                {valor + ''}%
              </Box>

              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translate(-50%, -90%)',
                  backgroundColor: colorClaro,
                  borderRadius: '50%',
                  padding: 1,
                  boxShadow: 2,
                }}
              >
                <IconoGrifo width="60px" />
              </Box>

              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: '50%',
                  transform: 'translate(-50%, 90%)',
                  backgroundColor: colorClaro,
                  borderRadius: '50%',
                  padding: 1,
                  boxShadow: 2,
                }}
              >
                <IconoCasa width="60px" />
              </Box>

              <Box
                sx={{
                  position: 'absolute',
                  left: 0,
                  top: '50%',
                  transform: 'translate(-90%, -50%)',
                  backgroundColor: colorClaro,
                  borderRadius: '50%',
                  padding: 1,
                  boxShadow: 2,
                }}
              >
                <IconoDoctor width="60px" />
              </Box>

              <Box
                sx={{
                  position: 'absolute',
                  right: 0,
                  top: '50%',
                  transform: 'translate(90%, -50%)',
                  backgroundColor: colorClaro,
                  borderRadius: '50%',
                  padding: 1,
                  boxShadow: 2,
                }}
              >
                {' '}
                <IconoPapel width="60px" />
              </Box>
            </Box>
          </Box>
        ) : (
          <Box
            sx={{
              display: 'flex',
              height: '80%',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Typography
              align="center"
              sx={{
                fontSize: 20,
                fontWeight: 600,
                color: '#999',
              }}
            >
              No hay datos disponibles
            </Typography>
          </Box>
        )}
      </>
    </Box>
  )
}
export default IndicatorIconChart
