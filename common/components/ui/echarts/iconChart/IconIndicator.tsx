import { Box, Grid, Typography } from '@mui/material'

interface IndicatorIconType {
  id: string
  titulo?: string
  subTitulo?: string
  muestra?: Boolean
  valor?: Number
  color?: string
}

const IconIndicator = ({
  id,
  titulo = 'Grafico de iconos detallados',
  subTitulo,
  muestra = false,
  valor,
  color = 'darkgreen',
}: IndicatorIconType) => {
  if (muestra) {
    valor = 50
  }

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
          <Grid container height="100%" width="100%" pt={2}></Grid>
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
export default IconIndicator
