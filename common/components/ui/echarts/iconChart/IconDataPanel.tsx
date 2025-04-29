import { Box, Divider, Grid, Typography } from '@mui/material'
import { DataType } from '../../../../types/graficoType'

export const IconDataPanel = ({
  nombre,
  datos,
  color,
  Icono,
}: {
  nombre: string
  datos: DataType[]
  color: string
  Icono: React.ComponentType<{ color: string; width: string; height: string }>
}) => (
  <Grid item height="45%" width="100%" justifyContent="center">
    <Typography color={color} fontWeight={600} align="center" fontSize={12}>
      {nombre}
    </Typography>
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      width="100%"
      height="80%"
      sx={{ px: 4 }}
    >
      <Icono color={color} width="120" height="120" />
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="space-evenly"
        alignItems="center"
        width="100%"
        height="100%"
      >
        {datos.map((detalle, index) => (
          <Typography key={index} sx={{ fontSize: 12 }}>
            <span style={{ fontWeight: 600 }}>{detalle.nombre} →</span>
            <span
              style={{
                border: '1px solid',
                borderColor: color,
                paddingRight: '3px',
                paddingLeft: '3px',
                marginLeft: '5px',
              }}
            >
              {detalle.valor}
            </span>
          </Typography>
        ))}
      </Box>
    </Box>
    <Divider sx={{ mt: 1 }} />
  </Grid>
)
