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
import FiltroComparativa from './filtroComparativaSector'
import { Box, Grid, Paper, Typography } from '@mui/material'
import { CustomSwitch } from '../../../common/components/ui/botones/CustomSwitch'
import VistaGraficaSelecionada from './vistaGraficaSeleccionada'
import { CustomFrame } from '../../../stories/utils/CustomFrame'
import { FullScreenLoading } from '../../../common/components/ui/progreso/FullScreenLoading'

const ComparativaGGAA = () => {
  const [datosEntidades, setDatosEntidades] = useState<PeticionNivelType>()
  const [datosSectores, setDatosSectores] = useState<SectorType[]>([])
  const [datosSectoresComparativa, setDatosSectoresComparativa] = useState<SectorType[]>([])
  const [sectorSeleccionado, setSectorSeleccionado] = useState<SectorType>()
  const [entidadSeleccionadaA, setEntidadSeleccionadaA] =
    useState<GraficoSeleccionado[]>()
  const [entidadSeleccionadaB, setEntidadSeleccionadaB] =
    useState<GraficoSeleccionado[]>()
  const [estadoSwitches, setEstadoSwitches] = useState<{
    [key: string]: { codigoGrafica: string; estado: boolean }
  }>({})
  const [estadoGraficos, setEstadoGraficos] = useState<{
    [ket: string]: GraficoSeleccionado[]
  }>({})
  const [loading, setLoading] = useState<boolean>(true)
  const [idSectorSeleccionada, setIdSectorSeleccionada] = useState<string>('')
  const [identificadorEntidadSeleccionadaA, setIdentificadorEntidadSeleccionadaA] =
    useState<string>('')
  const [identificadorEntidadSeleccionadaB, setIdentidadEntidadSeleccionadaB] =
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
    if (entidadA === '' && entidadA === '' && idSector !== '') {
      setSectorSeleccionado(datosSectoresComparativa.find((sector) => sector.id === idSector))
    } else {
      setIdentificadorEntidadSeleccionadaA(entidadA.split('-')[0])
      setIdentidadEntidadSeleccionadaB(entidadB.split('-')[0])
      setNombreEntidadSeleccionadaA(entidadA.split('-')[1])
      setNombreEntidadSeleccionadaB(entidadB.split('-')[1])
      setSectorSeleccionado(
        datosSectores.find((sector) => sector.id === idSector)
      )
    }
    console.log('...............................')
    console.log(idSector,' % ',entidadA,' % ', entidadB )
    console.log('...............................')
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
      const [respuestaA, respuestaB] = await Promise.all([Servicios.get({
        url: `${Constantes.baseUrl}/sector2/subsectores-variables`,
      }), Servicios.get({
        url: `${Constantes.baseUrl}/sector2/subsectores-variables-subvariables-comparativa`,
      })])
      setDatosSectores(respuestaA.datos)
      setDatosSectoresComparativa(respuestaB.datos)
    } catch (e) {
      imprimir('Error al obtner sectores', e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    }
  }
  const obtenerDatosGraficosEntidadA = async () => {
    try {
      setLoading(true)
      const [respuestaA, respuestaB] = await Promise.all([Servicios.get({
        url: `${Constantes.baseUrl}/sector2/${idSectorSeleccionada}/${identificadorEntidadSeleccionadaA}`,
      }), Servicios.get({
        url: `${Constantes.baseUrl}/sector2/${idSectorSeleccionada}/${identificadorEntidadSeleccionadaB}`,
      })])
      setEntidadSeleccionadaA(respuestaA.datos)
      setEntidadSeleccionadaB(respuestaB.datos)
    } catch (error) {
      imprimir('Error al obtener datos para los graficos')
      Alerta({ mensaje: InterpreteMensajes(error), variant: 'error' })
    } finally {
      setLoading(false)
    }
  }
  const inicioEstadoSwitches = () => {
    const iniciarEstadoSwitches: {
      [key: string]: { codigoGrafica: string; estado: boolean }
    } = {}
    const inicioEstadoGraficos: { [key: string]: GraficoSeleccionado[] } = {}
    sectorSeleccionado?.subsectores.forEach((subsector) => {
      subsector.variables.forEach((variable) => {
        iniciarEstadoSwitches[variable.nombre] = {
          codigoGrafica: variable.codigoGrafica,
          estado: false,
        }
        const datosA = budcarEntidadSeleccionada(entidadSeleccionadaA ? entidadSeleccionadaA : [], variable.nombre, variable.codigoGrafica)
        const datosB = budcarEntidadSeleccionada(entidadSeleccionadaB ? entidadSeleccionadaB : [], variable.nombre, variable.codigoGrafica)
        if (datosA && datosB) {
          inicioEstadoGraficos[variable.nombre] = [
            {
              codigoGrafica: variable.codigoGrafica,
              titulo: nombreEntidadSeleccionadaA,
              subTitulo: datosA?.subTitulo,
              datos: datosA?.datos,
            },
            {
              codigoGrafica: variable.codigoGrafica,
              titulo: nombreEntidadSeleccionadaB,
              subTitulo: datosB?.subTitulo,
              datos: datosB?.datos,
            },
          ]
        } else {
          iniciarEstadoSwitches[variable.nombre].estado = false
          return
        }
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
    actualizarGraficos(id, estaActivo)
    setEstadoSwitches((prevEstado) => ({
      ...prevEstado,
      [id]: { ...prevEstado[id], estado: !estaActivo },
    }))

  }
  const actualizarGraficos = (id: string, estaActivo: boolean) => {
    const codigoGrafica = estadoSwitches[id].codigoGrafica
    const datosA = entidadSeleccionadaA?.find(
      (valor) => valor.codigoGrafica === codigoGrafica && valor.titulo === id
    )
    const datosB = entidadSeleccionadaB?.find(
      (valor) => valor.codigoGrafica === codigoGrafica && valor.titulo === id
    )
    const conjuntoDeGraficos = [{
      codigoGrafica: codigoGrafica,
      titulo: nombreEntidadSeleccionadaA,
      subTitulo: datosA ? datosA.subTitulo : 'graficoA',
      datos: datosA ? datosA.datos : [],
    }, {
      codigoGrafica: codigoGrafica,
      titulo: nombreEntidadSeleccionadaB,
      subTitulo: datosB ? datosB.subTitulo : 'graficoB',
      datos: datosB ? datosB.datos : [],
    }]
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
  }

  const budcarEntidadSeleccionada = (entidadesAgrupadas: GraficoSeleccionado[], nombre: string, codigoGrafica: string): GraficoSeleccionado | undefined => {
    return entidadesAgrupadas?.find(
      (valor) =>
        valor.codigoGrafica === codigoGrafica &&
        valor.titulo === nombre
    )
  }

  useEffect(() => {
    obtenerEntidadesPeticion()
      .then(() =>
        obtenerSectoresPeticion()
      )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (sectorSeleccionado) {
      obtenerDatosGraficosEntidadA()
        .then(() => {
          inicioEstadoSwitches()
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
          sectoresComparativaDisponibles={datosSectoresComparativa}
          accionCorrecta={seleccionarSector}
        />
      )}
      {sectorSeleccionado && (
        <Grid container justifyContent="space-around" spacing={3}>
          <Grid item md={3} xs={12}>
            <Paper elevation={10} sx={{ padding: 2, width: 'auto', height: { md: '75vh', xs: 'auto' }, overflow: 'auto' }}>
              {sectorSeleccionado.subsectores.map(
                (subsectorData, indexSubsector) => (
                  <Box key={subsectorData.id}>
                    {datosSectoresComparativa && (<Typography
                      key={`${subsectorData.id}-${indexSubsector}-nombre`}
                      sx={{
                        background: 'rgb(80, 192, 178)',
                        padding: '5px',
                        color: 'white',
                      }}
                      textAlign="center"
                    >
                      {subsectorData.nombre}
                    </Typography>)}
                    {subsectorData.variables.map((variable, indexVariable) => (
                      <Box
                        key={`${variable.nombre}-${indexVariable}-variable`}
                        display="flex"
                        justifyContent="space-between"
                      >
                        {datosSectoresComparativa && (<Typography>{variable.nombre}</Typography>)}
                        {!datosSectoresComparativa && (<Typography
                          key={`${variable.id}-${indexVariable}-nombre`}
                          sx={{
                            background: 'rgb(80, 192, 178)',
                            padding: '5px',
                            color: 'white',
                          }}
                          textAlign="center"
                        >
                          {variable.nombre}
                        </Typography>)}
                        {datosSectoresComparativa && (<CustomSwitch
                          id={`id-${indexVariable}`}
                          titulo=""
                          marcado={
                            estadoSwitches[variable.nombre]?.estado || false
                          }
                          accion={() =>
                            controlEstadoSwitches(variable.nombre)
                          }
                          name="boton"
                          color="success"
                        />)}
                        {!datosSectoresComparativa && variable.subvariables?.map((subvariable) => (
                          <Box
                            key={`${subvariable.id}-subvariable`}
                            display="flex"
                            justifyContent="space-between"
                          >
                            <Typography>{subvariable.nombre}</Typography>
                            <CustomSwitch
                              id={`${subvariable.id}-${subvariable.nombre}`}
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
                    )
                    )}
                  </Box>
                )
              )}
            </Paper>
          </Grid>
          <Grid item md={9} xs={12}>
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
                Object.values(estadoGraficos[key]).map((grafico, index) => (
                  <Box
                    key={`${key}-${index}`}
                    sx={{
                      width: { md: '50%', xs: '100%' },
                      height: 'auto',
                      padding: '10px',
                    }}
                  >
                    <VistaGraficaSelecionada
                      id={`${grafico.titulo}-${grafico.subTitulo}-${index}-comparativa`}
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
