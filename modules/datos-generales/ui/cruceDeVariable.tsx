import React, { useEffect, useState } from 'react'
import {
  PeticionNivelType,
  SectorType,
  SubsectoresType,
} from '../types/sectorTypes'
import FiltroCruceDeVariable from './filtroCruceDeVariable'
import { useAlerts } from '../../../common/hooks'
import { Servicios } from '../../../common/services'
import { Constantes } from '../../../config'
import { imprimir } from '../../../common/utils/imprimir'
import { InterpreteMensajes } from '../../../common/utils'
import { Box, Grid, Paper, Typography } from '@mui/material'
import { CustomSwitch } from '../../../common/components/ui/botones/CustomSwitch'

const CruceDeVariable = () => {
  const [datosEntidades, setDatosEntidades] = useState<PeticionNivelType>()
  const [datosSectores, setDatosSectores] = useState<SectorType[]>([])
  const [nivelSeleccionado, setNivelSeleccionado] = useState<string>('')
  const [sectorSeleccionado, setSectorSeleccionado] = useState<SectorType>()
  const [mostrarSideBar, setMostrarSideBar] = useState<boolean>(false)
  const [estadoSwitches, setEstadoSwitches] = useState<{
    [key: string]: { codigoGrafica: string; estado: boolean }
  }>({})
  // const [estadoGraficos, setEstadoGraficos] = useState<{
  //     [ket: string]: GraficoSeleccionado
  // }>({})
  const { Alerta } = useAlerts()

  const seleccionarAmbosSectores = (
    sectorA: string,
    sectorB: string,
    repetido: boolean,
    codigoNivel: string
  ) => {
    if (repetido) {
      // Seleccionar un solo sector
      const sectorSeleccionado = datosSectores.find(
        (sector) => sector.id === sectorA
      )
      if (sectorSeleccionado) {
        setSectorSeleccionado(sectorSeleccionado)
      } else {
        Alerta({
          mensaje: 'Error al obtener datos de las subvariables',
          variant: 'warning',
        })
        return
      }
    } else {
      const subsectoresA = datosSectores.find((sector) => sector.id === sectorA)
      const subsectoresB = datosSectores.find((sector) => sector.id === sectorB)
      if (subsectoresA && subsectoresB) {
        const combinedSector: SectorType = {
          ...subsectoresA,
          subsectores: [
            ...subsectoresA.subsectores,
            ...subsectoresB.subsectores,
          ],
        }
        setSectorSeleccionado(combinedSector)
      } else {
        Alerta({
          mensaje: 'Error al obtener datos de las subvariables',
          variant: 'warning',
        })
        return
      }
    }
    setMostrarSideBar(true)
    setEstadoSwitches({})
    setNivelSeleccionado(codigoNivel)
    inicioEstadoSwitches()
  }
  const inicioEstadoSwitches = () => {
    const iniciarEstadoSwitches: {
      [key: string]: { codigoGrafica: string; estado: boolean }
    } = {}
    sectorSeleccionado?.subsectores.forEach((subsector) => {
      subsector.variables.forEach((variable) => {
        iniciarEstadoSwitches[variable.nombre] = {
          codigoGrafica: variable.codigoGrafica,
          estado: false,
        }
      })
    })
    setEstadoSwitches(iniciarEstadoSwitches)
  }
  const constrolEstadoSwitches = (id: string) => {
    const estaActivo = estadoSwitches[id]?.estado
    const activos = Object.values(estadoSwitches).filter(
      (estado) => estado.estado === true
    ).length

    if (!estaActivo && activos >= 2) {
      Alerta({
        mensaje: 'Solo se puede activar 2 variables',
        variant: 'warning',
      })
      return
    }

    setEstadoSwitches((prevEstado) => ({
      ...prevEstado,
      [id]: { ...prevEstado[id], estado: !estaActivo },
    }))
  }

  const obtenerEntidadesPeticion = async () => {
    try {
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/entidad2/niveles`,
      })
      setDatosEntidades(respuesta.datos)
    } catch (e) {
      imprimir('Error al obtener entidades', e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    }
  }
  const obtenerSectoresPeticion = async () => {
    try {
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/sector2/subsectores-variables-sbvariables-cruce-variable`,
      })
      setDatosSectores(respuesta.datos)
    } catch (e) {
      imprimir('Error al obtner sectores', e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    }
  }

  useEffect(() => {
    obtenerEntidadesPeticion()
      .then(() => obtenerSectoresPeticion())
      .catch((e) => {
        imprimir('Error al obtener entidades', e)
        Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      {datosEntidades && (
        <FiltroCruceDeVariable
          nivelesDisponibles={datosEntidades}
          sectoresDisponibles={datosSectores}
          accionCorrecta={seleccionarAmbosSectores}
        />
      )}
      {mostrarSideBar && (
        <Grid container justifyContent="space-around" spacing={3}>
          <Grid item md={3} xs={12}>
            <Paper
              elevation={10}
              sx={{
                padding: 2,
                width: 'auto',
                height: { md: '75vh', xs: 'auto' },
                overflow: 'auto',
              }}
            >
              {sectorSeleccionado?.subsectores?.map((subsector) => (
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
                            id={subvariable.id}
                            titulo=""
                            marcado={
                              estadoSwitches[subvariable.id]?.estado || false
                            }
                            accion={() =>
                              constrolEstadoSwitches(subvariable.id)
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
          </Grid>
          <Grid item md={9} xs={12}>
            <>GRAFICO</>
          </Grid>
        </Grid>
      )}
    </>
  )
}

export default CruceDeVariable
