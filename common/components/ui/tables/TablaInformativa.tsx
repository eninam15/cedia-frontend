import { Box, Grid, Typography } from '@mui/material'
import { datosTabla } from '../echarts/datosMuestra/datosMuestraGraficos'

interface InformacionType {
  nombre: string
  valor: string
}

interface TableType {
  id: string
  datos?: InformacionType[]
  titulo?: string
  subTitulo?: string
  colorSecundario: string
  colorTerciario: string
  muestra?: Boolean
}

const TableChart = ({
  datos,
  titulo = 'INFORMACION',
  subTitulo,
  colorSecundario = 'darkcyan',
  colorTerciario = '#9a99',
  muestra = false,
}: TableType) => {
  if (muestra) {
    datos = datosTabla
  }
  return (
    <Box width="100%" flexDirection="column">
      <Box width="100%" bgcolor={colorSecundario} p={1}>
        {titulo.toUpperCase()}
      </Box>
      {subTitulo && (
        <Typography width="100%" bgcolor={colorTerciario} p={1} align="center">
          {subTitulo}
        </Typography>
      )}

      {datos && datos.length > 0 ? (
        <Grid container py={1}>
          {datos.map((dato, index) => (
            <Grid item xs={12} sm={6} key={index} px={1}>
              <Box width="100%">
                <Box
                  width={'100%'}
                  bgcolor={colorTerciario}
                  p={1}
                  fontWeight={600}
                >
                  {dato.nombre}
                </Box>
                <Box width={'100%'} pl={1}>
                  {dato.valor}
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography
          align="center"
          style={{
            fontSize: 20,
            color: '#999',
          }}
        >
          No hay datos disponibles
        </Typography>
      )}
    </Box>
  )
}
export default TableChart
