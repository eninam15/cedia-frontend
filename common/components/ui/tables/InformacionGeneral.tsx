import { Box, useMediaQuery, useTheme } from '@mui/material'
import dayjs from 'dayjs'
import TableChart from './TablaInformativa'
import { BloqueAutoridades, AutoridadesType } from './BloqueAutoridades'

interface InformacionType {
  nombre: string
  valor: string
}
interface InformacionAutoridadesType {
  nombre: string
  datos: InformacionType[]
}

interface TableType {
  id: string
  entidad?: string
  colorPrimario: string
  colorTerciario: string
  datosGenerales: InformacionType[]
  datosAutoridadPrincipal: InformacionAutoridadesType
  datosAutoridades: AutoridadesType[]
}

const InformacionGeneral = ({
  entidad,
  colorPrimario = '#9a99',
  colorTerciario = '#9a99',
  datosGenerales,
  datosAutoridadPrincipal,
  datosAutoridades,
}: TableType) => {
  const theme = useTheme()
  const pequenio = useMediaQuery(theme.breakpoints.down('md'))

  return (
    <Box
      width="100%"
      height="100%"
      display="flex"
      flexDirection="column"
      border={1}
    >
      <Box
        bgcolor={colorPrimario}
        sx={{ p: 2, fontSize: 25, textAlign: 'center' }}
      >
        {entidad}
      </Box>

      <Box
        display="flex"
        flexDirection={pequenio ? 'column' : 'row'}
        flex="1"
        height="100%"
      >
        <Box display="flex" flexDirection="column" flex={1} borderRight={1}>
          <TableChart
            id="ssidPie"
            datos={datosGenerales}
            titulo="[1] Datos Generales"
            colorSecundario="darkcyan"
            colorTerciario="#9a99"
          />

          <Box display="flex" borderTop={1}>
            <Box
              flex={4}
              bgcolor={colorTerciario}
              p={1}
              fontWeight={600}
              display="flex"
            >
              Nº leyes remitidas al SEA (2011-{dayjs().year()}) Ley Nº 1198,
              Disposición adicional 7ma.
            </Box>
            <Box
              flex={1}
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              12345
            </Box>
          </Box>
        </Box>

        <Box display="flex" flexDirection="column" flex={1}>
          <TableChart
            id="ssiadPie"
            subTitulo={datosAutoridadPrincipal.nombre}
            datos={datosAutoridadPrincipal.datos}
            titulo="[2] COMPOSICION DE GOBIERNO"
            colorSecundario="darkcyan"
            colorTerciario="#9a99"
          />
          <BloqueAutoridades
            datos={datosAutoridades}
            colorTerciario="#9a99"
            muestra
          />
        </Box>
      </Box>
    </Box>
  )
}
export default InformacionGeneral
