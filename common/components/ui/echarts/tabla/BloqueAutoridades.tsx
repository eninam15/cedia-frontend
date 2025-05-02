import { Box, Tooltip, Typography } from '@mui/material'
import { datosAutoridades } from '../datosMuestra/datosMuestraGraficos'
import { Icono } from '../../Icono'

export interface DatoAutoridad {
  nombre: string
  valor: string
}

export interface Autoridad {
  autoridad: DatoAutoridad[]
}

export interface AutoridadesType {
  nombre: string
  datos: Autoridad[]
}

export interface TablaAutoridadesType {
  datos: AutoridadesType[]
  colorTerciario: string
  muestra?: Boolean
}

export const BloqueAutoridades = ({
  datos,
  muestra = false,
  colorTerciario,
}: TablaAutoridadesType) => {
  if (muestra) {
    datos = datosAutoridades
  }

  return (
    <Box width="100%" height="100%">
      {datos.map((dato, index) => (
        <Box key={index} display="flex" flexWrap="wrap" alignItems="center">
          <Box bgcolor={colorTerciario} m={1} px={1} minWidth={80}>
            {dato.nombre}
          </Box>

          {dato.datos.map((autoridad, index) => (
            <Tooltip
              key={index}
              title={
                <Box>
                  {autoridad.autoridad.map((dato, index) => (
                    <Typography key={index} variant="body2" fontWeight="bold">
                      {dato.nombre} : {dato.valor}
                    </Typography>
                  ))}
                </Box>
              }
            >
              <Box>
                <Icono
                  sx={{
                    color:
                      autoridad.autoridad?.find(
                        (dato) => dato.nombre === 'Genero'
                      )?.valor === 'F'
                        ? 'pink'
                        : 'blue',
                  }}
                >
                  {autoridad.autoridad?.find((dato) => dato.nombre === 'Genero')
                    ?.valor === 'F'
                    ? 'woman'
                    : 'man'}
                </Icono>
              </Box>
            </Tooltip>
          ))}
        </Box>
      ))}
    </Box>
  )
}
