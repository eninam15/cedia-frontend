import { useEffect, useState } from 'react'
import { GraficoSeleccionado, SubsectoresType } from '../types/sectorTypes'
import { useAlerts } from '../../../common/hooks'
import { Box, Paper, Typography } from '@mui/material'
import { CustomSwitch } from '../../../common/components/ui/botones/CustomSwitch'

interface DatosEntidadTypes {
  nombre: string
  datos: GraficoSeleccionado[]
}

interface DatosEntradaTypes {
  limite: number
  subsectores: SubsectoresType[]
  // entidadSeleccionadaA: DatosEntidadTypes
  // entidadSeleccionadaB: DatosEntidadTypes
  eleccionCorrecta: (
    nombre: string,
    idSubvariable: string,
    codigoGrafica: string
  ) => void
  eliminarEleccion: (nombre: string) => void
}

const ListaSuvbvariablesPaper = ({
  limite,
  subsectores,
  eleccionCorrecta,
  eliminarEleccion,
}: DatosEntradaTypes) => {
  const [estadoSwitches, setEstadoSwitches] = useState<{
    [key: string]: {
      idSubvariable: string
      estado: boolean
      codigoGrafica: string
    }
  }>({})
  const { Alerta } = useAlerts()

  const inicioEstadoSwitches = () => {
    const iniciarEstadoSwitches: {
      [key: string]: {
        idSubvariable: string
        estado: boolean
        codigoGrafica: string
      }
    } = {}
    subsectores.forEach((subsector) => {
      subsector.variables?.forEach((variable) => {
        variable.subvariables?.forEach((subvariable) => {
          iniciarEstadoSwitches[`${subvariable.nombre}-${variable.nombre}`] = {
            estado: false,
            idSubvariable: subvariable.id,
            codigoGrafica: variable.codigoGrafica,
          }
        })
      })
    })
    setEstadoSwitches(iniciarEstadoSwitches)
  }
  const controlEstadoSwitches = (nombreIdendificador: string) => {
    const estaActivo = estadoSwitches[nombreIdendificador].estado === true
    const cantidadActivos = Object.values(estadoSwitches).filter(
      (estado) => estado.estado === true
    ).length
    if (!estaActivo && cantidadActivos >= limite) {
      Alerta({
        mensaje: `Solo se puede activar ${limite} selecciones`,
        variant: 'warning',
      })
    } else {
      const nombre = nombreIdendificador.split('-')[0]
      if (!estaActivo) {
        eleccionCorrecta(
          nombre,
          estadoSwitches[nombreIdendificador].idSubvariable,
          estadoSwitches[nombreIdendificador].codigoGrafica
        )
      } else {
        eliminarEleccion(nombre)
      }

      setEstadoSwitches((prevEstado) => ({
        ...prevEstado,
        [nombreIdendificador]: {
          ...prevEstado[nombreIdendificador],
          estado: !estaActivo,
          idSubvariable: estadoSwitches[nombreIdendificador].idSubvariable,
          codigoGrafica: estadoSwitches[nombreIdendificador].codigoGrafica,
        },
      }))
    }
  }

  useEffect(() => {
    inicioEstadoSwitches()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <Paper
        elevation={10}
        sx={{
          padding: 2,
          width: 'auto',
          height: { md: '75vh', xs: 'auto' },
          overflow: 'auto',
        }}
      >
        {subsectores.map((subsector) => (
          <Box key={subsector.id}>
            <Typography
              key={`${subsector.id}-nombre`}
              sx={{
                background: 'rgb(80, 192, 178)',
                padding: '5px',
                color: 'white',
              }}
              textAlign="center"
            >
              {subsector.nombre}
            </Typography>
            {subsector.variables?.map((variable) => (
              <Box
                key={`${variable.id}-variable`}
                display="flex"
                flexDirection="column"
              >
                <Typography
                  sx={{
                    background: 'rgb(178, 185, 185)',
                    padding: '5px',
                    color: 'white',
                  }}
                  textAlign="center"
                >
                  {variable.nombre}
                </Typography>
                {variable.subvariables?.map((subvariable) => (
                  <Box
                    key={`${subvariable.id}-subvariable`}
                    display="flex"
                    justifyContent="space-between"
                  >
                    <Typography>{subvariable.nombre}</Typography>
                    <CustomSwitch
                      id={`${subvariable.id}-switch`}
                      titulo=""
                      marcado={
                        estadoSwitches[
                          `${subvariable.nombre}-${variable.nombre}`
                        ]?.estado || false
                      }
                      accion={() =>
                        controlEstadoSwitches(
                          `${subvariable.nombre}-${variable.nombre}`
                        )
                      }
                      name="boton"
                      color="success"
                    />
                  </Box>
                ))}
              </Box>
            ))}
          </Box>
        ))}
      </Paper>
    </>
  )
}

export default ListaSuvbvariablesPaper
