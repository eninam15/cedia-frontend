import { Box, Grid, Typography } from '@mui/material'
import { BloqueInformativo } from './BloqueInformativo'
import { datosTabla } from '../datosMuestra/datosMuestraGraficos'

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
  titulo = 'Informacion',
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
              <BloqueInformativo
                nombre={dato.nombre}
                label={dato.valor}
                color={colorTerciario}
              />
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
