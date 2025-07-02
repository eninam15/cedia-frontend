import { useEffect, useState } from 'react'
import {
  GraficoSeleccionado,
  PeticionNivelType,
  SectorType,
} from '../types/sectorTypes'
import { useAlerts } from '../../../common/hooks'
import { Servicios } from '../../../common/services'
import { Constantes } from '../../../config'
import { imprimir } from '../../../common/utils/imprimir'
import { InterpreteMensajes } from '../../../common/utils'
import FiltroComparativa from './filtros/filtroComparativaSector'
import { Box, Grid, Paper, Typography } from '@mui/material'
import { CustomSwitch } from '../../../common/components/ui/botones/CustomSwitch'
import VistaGraficaSelecionada from './vistaGraficaSeleccionada'
import { CustomFrame } from '../../../stories/utils/CustomFrame'
import { FullScreenLoading } from '../../../common/components/ui/progreso/FullScreenLoading'

const ComparativaGGAA = () => {
  const [datosEntidades, setDatosEntidades] = useState<PeticionNivelType>()
  const [datosSectores, setDatosSectores] = useState<SectorType[]>([])
  const [sectorSeleccionado, setSectorSeleccionado] = useState<SectorType>()
  const [entidadSeleccionadaA, setEntidadSeleccionadaA] =
    useState<GraficoSeleccionado[]>()
  const [entidadSeleccionadaB, setEntidadSeleccionadaB] =
    useState<GraficoSeleccionado[]>()
  const [estadoSwitches, setEstadoSwitches] = useState<{
    [key: string]: { codigoGrafica: string; estado: boolean }
  }>({})
  const [estadoGraficos, setEstadoGraficos] = useState<{
    [ket: string]: Set<GraficoSeleccionado>
  }>({})
  const [loading, setLoading] = useState<boolean>(true)
  const [idSectorSeleccionada, setIdSectorSeleccionada] = useState<string>('')
  const [idEntidadSeleccionadaA, setIdEntidadSeleccionadaA] =
    useState<string>('')
  const [idEntidadSeleccionadaB, setIdEntidadSeleccionadaB] =
    useState<string>('')
  const [nombreEntidadSeleccionadaA, setNombreEntidadSeleccionadaA] =
    useState<string>('')
  const [nombreEntidadSeleccionadaB, setNombreEntidadSeleccionadaB] =
    useState<string>('')
  const { Alerta } = useAlerts()

  const seleccionarSector = (
    idSector: string,
    entidadA: string,
    entidadB: string
  ) => {
    setSectorSeleccionado(
      datosSectores.find((sector) => sector.id === idSector)
    )
    setIdEntidadSeleccionadaA(entidadA.split('-')[0])
    setIdEntidadSeleccionadaB(entidadB.split('-')[0])
    setNombreEntidadSeleccionadaA(entidadA.split('-')[1])
    setNombreEntidadSeleccionadaB(entidadB.split('-')[1])
    setIdSectorSeleccionada(idSector)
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
  const obtenerDatosGraficosEntidadA = async (
    idSector: string,
    idEntidad: string
  ) => {
    try {
      setLoading(true)
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/sector2/${idSector}/${idEntidad}`,
      })
      setEntidadSeleccionadaA(respuesta.datos)
    } catch (e) {
      imprimir('Error al obtener datos para los graficos')
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      setLoading(false)
    }
  }
  const obtenerDatosGraficosEntidadB = async (
    idSector: string,
    idEntidad: string
  ) => {
    try {
      setLoading(true)
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/sector2/${idSector}/${idEntidad}`,
      })
      setEntidadSeleccionadaB(respuesta.datos)
    } catch (e) {
      imprimir('Error al obtener datos para los graficos')
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      setLoading(false)
    }
  }
  const inicioEstadoSwitches = () => {
    const iniciarEstadoSwitches: {
      [key: string]: { codigoGrafica: string; estado: boolean }
    } = {}
    const inicioEstadoGraficos: { [key: string]: Set<GraficoSeleccionado> } = {}
    let activados = 0
    sectorSeleccionado?.subsectores.forEach((subsector) => {
      subsector.variables.forEach((variable) => {
        const seActiva = activados < 2
        iniciarEstadoSwitches[variable.nombre] = {
          codigoGrafica: variable.codigoGrafica,
          estado: seActiva,
        }
        const datosA = entidadSeleccionadaA?.find(
          (valor) =>
            valor.codigoGrafica === variable.codigoGrafica &&
            valor.titulo === variable.nombre
        )
        const datosB = entidadSeleccionadaB?.find(
          (valor) =>
            valor.codigoGrafica === variable.codigoGrafica &&
            valor.titulo === variable.nombre
        )
        if (datosA && datosB && seActiva) {
          const conjuntoDeGtraficos = new Set<GraficoSeleccionado>()
          conjuntoDeGtraficos.add({
            codigoGrafica: variable.codigoGrafica,
            titulo: nombreEntidadSeleccionadaA,
            subTitulo: datosA?.subTitulo,
            datos: datosA?.datos,
          })
          conjuntoDeGtraficos.add({
            codigoGrafica: variable.codigoGrafica,
            titulo: nombreEntidadSeleccionadaB,
            subTitulo: datosB?.subTitulo,
            datos: datosB?.datos,
          })
          inicioEstadoGraficos[variable.nombre] = conjuntoDeGtraficos
        } else {
          iniciarEstadoSwitches[variable.nombre].estado = false
          return
        }
        if (seActiva) activados++
      })
    })
    setEstadoGraficos(inicioEstadoGraficos)
    setEstadoSwitches(iniciarEstadoSwitches)
  }
  const controlEstadoSwitches = (id: string) => {
    const estaActivo = estadoSwitches[id].estado === true
    const activos = Object.values(estadoSwitches).filter(
      (estado) => estado.estado === true
    ).length
    if (!estaActivo && activos >= 2) {
      Alerta({
        mensaje: 'Solo se puede activar hasta 2 variables',
        variant: 'warning',
      })
      return
    }
    const graficoEncontrado = actualizarGraficos(id, estaActivo)
    if (graficoEncontrado) {
      setEstadoSwitches((prevEstado) => ({
        ...prevEstado,
        [id]: { ...prevEstado[id], estado: !estaActivo },
      }))
    }
  }
  const actualizarGraficos = (id: string, estaActivo: boolean): boolean => {
    const codigoGrafica = estadoSwitches[id].codigoGrafica
    const datosA = entidadSeleccionadaA?.find(
      (valor) => valor.codigoGrafica === codigoGrafica && valor.titulo === id
    )
    const datosB = entidadSeleccionadaB?.find(
      (valor) => valor.codigoGrafica === codigoGrafica && valor.titulo === id
    )
    if (!datosA || !datosB) {
      Alerta({
        mensaje: 'No hay datos para mostrar en los gráfico',
        variant: 'warning',
      })
      return false
    }
    const conjuntoDeGraficos = new Set<GraficoSeleccionado>()
    conjuntoDeGraficos.add({
      codigoGrafica: codigoGrafica,
      titulo: nombreEntidadSeleccionadaA,
      subTitulo: datosA.subTitulo,
      datos: datosA.datos,
    })
    conjuntoDeGraficos.add({
      codigoGrafica: codigoGrafica,
      titulo: nombreEntidadSeleccionadaB,
      subTitulo: datosB.subTitulo,
      datos: datosB.datos,
    })
    if (!estaActivo) {
      setEstadoGraficos((graficosAnteriores) => ({
        ...graficosAnteriores,
        [id]: conjuntoDeGraficos,
      }))
    } else {
      setEstadoGraficos((graficosAnteriores) => {
        const nuevosEstadosGrafico = { ...graficosAnteriores }
        delete nuevosEstadosGrafico[id]
        return nuevosEstadosGrafico
      })
    }
    return true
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
    if (sectorSeleccionado) {
      obtenerDatosGraficosEntidadA(idSectorSeleccionada, idEntidadSeleccionadaA)
        .then(() => {
          obtenerDatosGraficosEntidadB(
            idSectorSeleccionada,
            idEntidadSeleccionadaB
          )
            .then(() => inicioEstadoSwitches())
            .catch((e) => {
              imprimir('Error al obtener los datos de los graficos')
              Alerta({ mensaje: InterpreteMensajes(e), variant: 'error' })
            })
        })
        .catch((e) => {
          imprimir('Error al obtener los datos de los graficos')
          Alerta({ mensaje: InterpreteMensajes(e), variant: 'error' })
        })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectorSeleccionado])

  return (
    <>
      {loading && (
        <CustomFrame color="white" height="100%">
          <FullScreenLoading />
        </CustomFrame>
      )}
      {datosEntidades && (
        <FiltroComparativa
          nivelesDisponibles={datosEntidades}
          sectoresDisponibles={datosSectores}
          accionCorrecta={seleccionarSector}
        />
      )}
      {sectorSeleccionado && (
        <Grid container justifyContent="space-around" spacing={3}>
          <Grid item md={4} xs={12}>
            <Paper elevation={10} sx={{ padding: 2, overflowY: 'auto' }}>
              {sectorSeleccionado.subsectores.map(
                (subsectorData, indexSubsector) => {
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
                      {subsectorData.variables.map(
                        (variable, indexVariable) => (
                          <Box
                            key={`${variable.nombre}-${indexVariable}-variable`}
                            display="flex"
                            justifyContent="space-between"
                          >
                            <Typography>{variable.nombre}</Typography>
                            <CustomSwitch
                              id="id"
                              titulo=""
                              marcado={
                                estadoSwitches[variable.nombre]?.estado || false
                              }
                              accion={() =>
                                controlEstadoSwitches(variable.nombre)
                              }
                              name="boton"
                              color="success"
                            />
                          </Box>
                        )
                      )}
                    </Box>
                  )
                }
              )}
            </Paper>
          </Grid>
          <Grid item md={8} xs={12}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexWrap: 'wrap',
                alignContent: 'flex-start',
              }}
            >
              {Object.keys(estadoGraficos).map((key) =>
                Array.from(estadoGraficos[key]).map((grafico, index) => (
                  <Box
                    key={`${key}-${index}`}
                    sx={{ width: { md: '50%', xs: '100%' }, height: 'auto' }}
                  >
                    <VistaGraficaSelecionada
                      id={`${grafico.titulo}-${index}-comparativa`}
                      codigoGrafica={grafico.codigoGrafica}
                      titulo={grafico.titulo}
                      subTitulo={grafico.subTitulo}
                      datos={grafico.datos}
                    />
                  </Box>
                ))
              )}
            </Box>
          </Grid>
        </Grid>
      )}
    </>
  )
}

export default ComparativaGGAA
