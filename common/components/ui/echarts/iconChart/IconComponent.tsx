import { Box, Grid, Typography } from '@mui/material'
import { ChartDataType } from '../../../../types/graficoType'
import { IconDataPanel } from './IconDataPanel'
import { datosIconosDetallados } from '../datosMuestra/datosMuestraGraficos'
import { IconoEscuela } from '../../iconos/IconoEscuela'
import { IconoHospital } from '../../iconos/IconoHospital'

interface IconosComponenteType {
  id: string
  titulo?: string
  subTitulo?: string
  muestra?: Boolean
  datos?: ChartDataType[]
  color?: string
}

const IconComponent = ({
  id,
  titulo = 'Grafico de iconos detallados',
  subTitulo,
  muestra = false,
  datos,
  color = 'darkgreen',
}: IconosComponenteType) => {
  if (muestra) {
    datos = datosIconosDetallados
  }
  const [primerDato, segundoDato] = datos || []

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
        {datos && datos.length > 1 ? (
          <Grid container height="100%" width="100%" pt={2}>
            <IconDataPanel
              nombre={primerDato.nombre}
              datos={primerDato.datos}
              color={color}
              Icono={IconoEscuela}
            />
            <IconDataPanel
              nombre={segundoDato.nombre}
              datos={segundoDato.datos}
              color={color}
              Icono={IconoHospital}
            />
          </Grid>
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
export default IconComponent
