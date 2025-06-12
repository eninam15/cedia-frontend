import { useEffect, useState } from 'react'
import { PeticionNivelType, SectorType } from '../types/sectorTypes'
import { useAlerts } from '../../../common/hooks'
import { Servicios } from '../../../common/services'
import { Constantes } from '../../../config'
import { imprimir } from '../../../common/utils/imprimir'
import { InterpreteMensajes } from '../../../common/utils'
import FiltroComparativa from './filtroComparativaSector'
import { Box, Grid, Paper, Typography } from '@mui/material'
import { CustomSwitch } from '../../../common/components/ui/botones/CustomSwitch'
import VistaGraficaSelecionada from './vistaGraficaSeleccionada'
import { quemandoDatosCanes } from '../types/sector'

const ComparativaGGAA = () => {
  const [datosEntidades, setDatosEntidades] = useState<PeticionNivelType>()
  const [datosSectores, setDatosSectores] = useState<SectorType[]>([])
  const [sectorSeleccionado, setSectorSeleccionado] = useState<SectorType>()
  const [estadoSwitches, setEstadoSwitches] = useState<{
    [key: string]: { codigoGrafica: string, estado: boolean }
  }>({})
  const { Alerta } = useAlerts()

  const seleccionarSector = (id: string) => {
    setSectorSeleccionado(datosSectores.find((sector) => sector.id === id))
    setEstadoSwitches({})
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
        url: `${Constantes.baseUrl}/sector2/subsectores-variables`,
      })
      setDatosSectores(respuesta.datos)
    } catch (e) {
      imprimir('Error al obtner sectores', e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    }
  }
  const inicioEstadoSwitches = () => {
    const iniciarEstadoSwitches: { [key: string]: { codigoGrafica: string, estado: boolean } } = {}
    let activados = 0
    sectorSeleccionado?.subsectores.forEach((subsector) => {
      subsector.variables.forEach((variable) => {
        const seActiva = activados < 4
        iniciarEstadoSwitches[variable.nombre] = { codigoGrafica: variable.codigoGrafica, estado: seActiva }
        if (seActiva) activados++
      })
    })
    setEstadoSwitches(iniciarEstadoSwitches)
  }
  const controlEstadoSwitches = (id: string) => {
    const estaActivo = estadoSwitches[id].estado === true
    const activos = Object.values(estadoSwitches).filter(
      (estado) => estado.estado === true
    ).length
    if (!estaActivo && activos >= 4) {
      Alerta({
        mensaje: 'Solo se puede activar hasta 4 variables',
        variant: 'warning',
      })
      return
    }
    setEstadoSwitches((prevEstado) => ({
      ...prevEstado,
      [id]: { ...prevEstado[id], estado: !estaActivo },
    }))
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

  return (
    <>
      {datosEntidades && (
        <FiltroComparativa
          nivelesDisponibles={datosEntidades}
          sectoresDisponibles={datosSectores}
          accionCorrecta={seleccionarSector}
        />
      )}
      {sectorSeleccionado && (
        <Grid container justifyContent="space-around" padding={2}>
          <Grid item md={3} xs={11}>
            <Paper elevation={10} sx={{ padding: 2, overflowY: 'auto' }}>
              {sectorSeleccionado.subsectores.map((subsectorData, indexSubsector) => {
                return (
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
                          id="id"
                          titulo=""
                          marcado={estadoSwitches[variable.nombre]?.estado || false}
                          accion={() => controlEstadoSwitches(variable.nombre)}
                          name="boton"
                          color="success"
                        />
                      </Box>
                    ))}
                  </Box>
                );
              })}
            </Paper>
          </Grid>
          <Grid item md={8} xs={11}>
            <Grid container spacing={2}>
              <Grid item md={6} xs={11}>
                <VistaGraficaSelecionada id="12" codigoGrafica="GBV" datos={quemandoDatosCanes} />
              </Grid>
              <Grid item md={6} xs={11}>
                <VistaGraficaSelecionada id="123" codigoGrafica="GBH" datos={quemandoDatosCanes} />
              </Grid>
              <Grid item md={6} xs={11}>
                <VistaGraficaSelecionada id="1233" codigoGrafica="GBH" datos={quemandoDatosCanes} />
              </Grid>
              <Grid item md={6} xs={11}>
                <VistaGraficaSelecionada id="12333" codigoGrafica="GBO" datos={quemandoDatosCanes} />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      )}
    </>
  )
}

export default ComparativaGGAA
