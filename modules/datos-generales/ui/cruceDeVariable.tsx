import { useEffect, useState } from 'react'
import { PeticionNivelType, SectorType } from '../types/sectorTypes'
import FiltroCruceDeVariable from './filtroCruceDeVariable'
import { useAlerts } from '../../../common/hooks'
import { Servicios } from '../../../common/services'
import { Constantes } from '../../../config'
import { imprimir } from '../../../common/utils/imprimir'
import { InterpreteMensajes } from '../../../common/utils'
import { Box, Card, Grid, Paper, Typography } from '@mui/material'
import { CustomSwitch } from '../../../common/components/ui/botones/CustomSwitch'
import ScatterChart, {
  CoordenadasType,
} from '../../../common/components/ui/echarts/scatterChart/ScatterChart'

const CruceDeVariable = () => {
  const [datosEntidades, setDatosEntidades] = useState<PeticionNivelType>()
  const [datosSectores, setDatosSectores] = useState<SectorType[]>([])
  const [sectorSeleccionado, setSectorSeleccionado] = useState<SectorType>()
  const [mostrarSideBar, setMostrarSideBar] = useState<boolean>(false)
  const [estadoSwitches, setEstadoSwitches] = useState<{
    [key: string]: { idSubvariable: string; estado: boolean }
  }>({})
  const [nivelGobierno, setNivelGobierno] = useState<string>('')
  const [parDatos, setParDatos] = useState<
    { nombre: string; idSubvariable: string }[]
  >([])
  const [datosCruceDeVariables, setDatosCruceDeVariables] = useState<
    CoordenadasType[]
  >([])
  const [verGrafico, setVerGrafico] = useState<boolean>(false)

  const { Alerta } = useAlerts()

  const seleccionarAmbosSectores = (
    sectorA: string,
    sectorB: string,
    repetido: boolean,
    codigoNivel: string
  ) => {
    if (repetido) {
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
    setNivelGobierno(codigoNivel)
  }
  const inicioEstadoSwitches = () => {
    const iniciarEstadoSwitches: {
      [key: string]: { idSubvariable: string; estado: boolean }
    } = {}
    sectorSeleccionado?.subsectores.forEach((subsector) => {
      subsector.variables.forEach((variable) => {
        variable.subvariables.forEach((subvariable) => {
          iniciarEstadoSwitches[subvariable.nombre] = {
            estado: false,
            idSubvariable: variable.id,
          }
        })
      })
    })
    setEstadoSwitches(iniciarEstadoSwitches)
  }
  const controlEstadoSwitches = (id: string) => {
    const estaActivo = estadoSwitches[id].estado === true
    const activos = Object.values(estadoSwitches).filter(
      (estado) => estado.estado === true
    ).length
    if (!estaActivo && activos === 2) {
      Alerta({
        mensaje: 'Solo se puede activar hasta 2 subvariables',
        variant: 'warning',
      })
      return
    }
    setEstadoSwitches((prevEstado) => ({
      ...prevEstado,
      [id]: { ...prevEstado[id], estado: !estaActivo },
    }))
    if (!estaActivo) {
      if (parDatos.length < 2) {
        setParDatos([
          ...parDatos,
          { nombre: id, idSubvariable: estadoSwitches[id].idSubvariable },
        ])
      } else {
        Alerta({
          mensaje: 'Solo se pueden seleccionar 2 subvariables',
          variant: 'warning',
        })
      }
    } else {
      setParDatos(parDatos.filter((item) => item.nombre !== id))
    }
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
  const obtenerDatosParaUnSector = async (
    idSubvariableA: string,
    idSubvariableB: string,
    nivelGobierno: string
  ) => {
    try {
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/subvariable2/${idSubvariableA}/${idSubvariableB}/${nivelGobierno}/cruce-variable`,
      })
      setDatosCruceDeVariables(respuesta.datos)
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

  useEffect(() => {
    inicioEstadoSwitches()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectorSeleccionado])

  useEffect(() => {
    if (parDatos.length === 2) {
      obtenerDatosParaUnSector(
        parDatos[0].idSubvariable,
        parDatos[1].idSubvariable,
        nivelGobierno
      )
      setVerGrafico(true)
    } else {
      setVerGrafico(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parDatos])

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
                              estadoSwitches[subvariable.nombre]?.estado ||
                              false
                            }
                            accion={() =>
                              controlEstadoSwitches(subvariable.nombre)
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
            {verGrafico && (
              <Card sx={{ width: '100%' }}>
                <ScatterChart
                  id="scatter-chart"
                  itemA={parDatos[0]?.nombre || ''}
                  itemB={parDatos[1]?.nombre || ''}
                  datos={datosCruceDeVariables}
                />
              </Card>
            )}
            {!verGrafico && (
              <Card
                sx={{
                  backgroundColor: 'transparent',
                  width: '100%',
                  height: '400px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  fontSize: 20,
                  fontWeight: 'bold',
                  color: '#999',
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontSize: 20, fontWeight: 'bold', color: '#999' }}
                >
                  SELECCIONE 2 PARA VISUALIZAR
                </Typography>
              </Card>
            )}
          </Grid>
        </Grid>
      )}
    </>
  )
}

export default CruceDeVariable
