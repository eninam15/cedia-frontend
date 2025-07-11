import { Box, Paper, Typography } from '@mui/material'
import { GraficoSeleccionado, SubsectoresType } from '../types/sectorTypes'
import { CustomSwitch } from '../../../common/components/ui/botones/CustomSwitch'
import { useEffect, useState } from 'react'
import { useAlerts } from '../../../common/hooks'

interface DatosEntidadTypes {
  nombre: string
  datos: GraficoSeleccionado[]
}

interface DatosEntradaTypes {
  limite: number
  subsectores: SubsectoresType[]
  entidadSeleccionadaA: DatosEntidadTypes
  entidadSeleccionadaB: DatosEntidadTypes
  eleccionCorrecta: (nombre: string, codigoGrafica: string) => void
  eliminarEleccion: (nombre: string) => void
}

const ListaVariablesPaper = ({
  limite,
  subsectores,
  entidadSeleccionadaA,
  entidadSeleccionadaB,
  eleccionCorrecta,
  eliminarEleccion,
}: DatosEntradaTypes) => {
  const [estadoSwitches, setEstadoSwitches] = useState<{
    [key: string]: { estado: boolean; codigoGrafica: string }
  }>({})
  const { Alerta } = useAlerts()

  const inicioEstadoSwitches = () => {
    const iniciarEstadoSwitches: {
      [key: string]: { estado: boolean; codigoGrafica: string }
    } = {}
    const inicioEstadoGraficos: { [key: string]: GraficoSeleccionado[] } = {}
    subsectores.forEach((subsector) => {
      subsector.variables.forEach((variable) => {
        iniciarEstadoSwitches[variable.nombre] = {
          codigoGrafica: variable.codigoGrafica,
          estado: false,
        }
        const datosA = budcarEntidadSeleccionada(
          entidadSeleccionadaA.datos ? entidadSeleccionadaA.datos : [],
          variable.nombre,
          variable.codigoGrafica
        )
        const datosB = budcarEntidadSeleccionada(
          entidadSeleccionadaB.datos ? entidadSeleccionadaB.datos : [],
          variable.nombre,
          variable.codigoGrafica
        )
        if (datosA && datosB) {
          inicioEstadoGraficos[variable.nombre] = [
            {
              id: datosA.id,
              codigoGrafica: variable.codigoGrafica,
              titulo: entidadSeleccionadaA.nombre,
              subTitulo: datosA?.subTitulo,
              datos: datosA?.datos,
            },
            {
              id: datosB.id,
              codigoGrafica: variable.codigoGrafica,
              titulo: entidadSeleccionadaB.nombre,
              subTitulo: datosB?.subTitulo,
              datos: datosB?.datos,
            },
          ]
        } else {
          iniciarEstadoSwitches[variable.nombre].estado = false
        }
      })
    })
    setEstadoSwitches(iniciarEstadoSwitches)
  }
  const budcarEntidadSeleccionada = (
    entidadesAgrupadas: GraficoSeleccionado[],
    nombre: string,
    codigoGrafica: string
  ): GraficoSeleccionado | undefined => {
    return entidadesAgrupadas?.find(
      (valor) =>
        valor.codigoGrafica === codigoGrafica && valor.titulo === nombre
    )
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
      if (!estaActivo) {
        eleccionCorrecta(
          nombreIdendificador,
          estadoSwitches[nombreIdendificador].codigoGrafica
        )
      } else {
        eliminarEleccion(nombreIdendificador)
      }

      setEstadoSwitches((prevEstado) => ({
        ...prevEstado,
        [nombreIdendificador]: {
          ...prevEstado[nombreIdendificador],
          estado: !estaActivo,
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
        {subsectores.map((subsectorData, indexSubsector) => (
          <Box key={subsectorData.id}>
            <Typography
              key={`${subsectorData.id}-${indexSubsector}-nombre`}
              sx={{
                background: 'rgb(80, 192, 178)',
                padding: '5px',
                color: 'white',
              }}
              textAlign="center"
            >
              {subsectorData.nombre}
            </Typography>
            {subsectorData.variables.map((variable, indexVariable) => (
              <Box
                key={`${variable.nombre}-${indexVariable}-variable`}
                display="flex"
                justifyContent="space-between"
              >
                <Typography>{variable.nombre}</Typography>
                <CustomSwitch
                  id={`id-${indexVariable}`}
                  titulo=""
                  marcado={estadoSwitches[variable.nombre]?.estado || false}
                  accion={() => controlEstadoSwitches(variable.nombre)}
                  name="boton"
                  color="success"
                />
              </Box>
            ))}
          </Box>
        ))}
      </Paper>
    </>
  )
}

export default ListaVariablesPaper
