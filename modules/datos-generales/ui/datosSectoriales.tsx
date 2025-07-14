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
import FiltroSector from './filtros/filtroSector'
import { Box, Grid, Paper, Typography } from '@mui/material'
import { CustomSwitch } from '../../../common/components/ui/botones/CustomSwitch'
import VistaGraficaSelecionada from './vistaGraficaSeleccionada'
import {
  datosIconosDetallados,
  datosCanesFelinosAvesMuestraReloj,
  quemandoDatosCanesAgrupados,
  quemandoDatosFelinos,
  quemandoDatosFelinosAgrupados,
} from '../types/selectorDinamico'

const DatosSectoriales = () => {
  const [datosEntidades, setDatosEntidades] = useState<PeticionNivelType>()
  const [datosSectores, setDatosSectores] = useState<SectorType[]>([])
  const [sectorSeleccionado, setSectorSeleccionado] = useState<SectorType>()
  const [estadoSwitches, setEstadoSwitches] = useState<{
    [key: string]: { codigoGrafica: string; estado: boolean }
  }>({})
  const [estadoGraficos, setEstadoGraficos] = useState<{
    [ket: string]: GraficoSeleccionado
  }>({})
  const [datosGraficos, setDatosGraficos] = useState<GraficoSeleccionado[]>([])
  const [idEntidadSeleccionada, setIdEntidadSeleccionada] = useState<string>('')
  const [idSectorSeleccionada, setIdSectorSeleccionada] = useState<string>('')
  const [estadoNoHayDatos, setEstadoNoHayDatos] = useState<boolean>(false)

  const { Alerta } = useAlerts()

  const quemandoGraficosIniciales: GraficoSeleccionado[] = [
    {
      codigoGrafica: 'GBV',
      titulo: 'Ejecución del gasto total (MM Bs. y porcentaje)',
      subTitulo: 'Poblacions de canes agrupados',
      datos: quemandoDatosCanesAgrupados,
    },
    {
      codigoGrafica: 'GBA',
      titulo: 'variable1',
      subTitulo: 'Poblacion de felinos',
      datos: quemandoDatosFelinos,
    },
    {
      codigoGrafica: 'GIC',
      titulo: 'variable2',
      subTitulo: 'Poblacion de felinos grandes',
      datos: datosCanesFelinosAvesMuestraReloj,
    },
    {
      codigoGrafica: 'GDP',
      titulo: 'variable3',
      subTitulo: 'Unidades educativas',
      datos: quemandoDatosCanesAgrupados,
    },
    {
      codigoGrafica: 'GBV',
      titulo: 'variable4',
      subTitulo: 'Poblacion de felinos grandes',
      datos: quemandoDatosFelinos,
    },
    {
      codigoGrafica: 'GBO',
      titulo: 'variable5',
      subTitulo: 'Poblacion de felinos grandes',
      datos: quemandoDatosFelinosAgrupados,
    },
    {
      codigoGrafica: 'GID',
      titulo: 'variable6',
      subTitulo: 'Poblacion de felinos grandes',
      datos: quemandoDatosFelinosAgrupados,
    },
  ]

  const seleccionarSector = (idSector: string, idEndidad: string) => {
    setSectorSeleccionado(
      datosSectores.find((sector) => sector.id === idSector)
    )
    setEstadoSwitches({})
    setIdEntidadSeleccionada(idEndidad)
    setIdSectorSeleccionada(idSector)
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
  const obtenerDatosGraficos = async (idSector: string, idEntidad: string) => {
    try {
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/sector2/${idSector}/${idEntidad}`,
      })
      setDatosGraficos(respuesta.datos)
    } catch (e) {
      imprimir('Error al obtener datos para los graficos')
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    }
  }
  const inicioEstadoSwitches = () => {
    const iniciarEstadoSwitches: {
      [key: string]: { codigoGrafica: string; estado: boolean }
    } = {}
    const inicioEstadoGraficos: { [key: string]: GraficoSeleccionado } = {}
    let activados = 0

    sectorSeleccionado?.subsectores.forEach((subsector) => {
      subsector.variables.forEach((variable) => {
        const seActiva = activados < 4
        iniciarEstadoSwitches[variable.nombre] = {
          codigoGrafica: variable.codigoGrafica,
          estado: seActiva,
        }
        const datos = datosGraficos.find(
          (graficoBusca) =>
            graficoBusca.codigoGrafica === variable.codigoGrafica &&
            graficoBusca.titulo === variable.nombre
        )
        if (!datos) {
          iniciarEstadoSwitches[variable.nombre].estado = false
          return
        }
        if (seActiva) {
          inicioEstadoGraficos[variable.nombre] = {
            codigoGrafica: datos.codigoGrafica,
            titulo: datos.titulo,
            subTitulo: datos.subTitulo,
            datos: datos.datos,
          }
          activados++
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
    if (!estaActivo && activos >= 4) {
      Alerta({
        mensaje: 'Solo se puede activar hasta 4 variables',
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
    const graficoDatos = datosGraficos.find(
      (graficoBusca) =>
        graficoBusca.codigoGrafica === estadoSwitches[id].codigoGrafica &&
        graficoBusca.titulo === id
    )
    if (!graficoDatos) {
      Alerta({
        mensaje: 'No hay datos para mostrar en el grafico',
        variant: 'warning',
      })
      return false
    }
    if (!estaActivo) {
      setEstadoGraficos((graficosAnteriores) => ({
        ...graficosAnteriores,
        [graficoDatos.titulo]: graficoDatos,
      }))
    } else {
      setEstadoGraficos((graficosAnteriores) => {
        const nuevoEstadoGrafico = { ...graficosAnteriores }
        delete nuevoEstadoGrafico[graficoDatos.titulo]
        return nuevoEstadoGrafico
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
      obtenerDatosGraficos(idSectorSeleccionada, idEntidadSeleccionada)
        .then(() => inicioEstadoSwitches())
        .catch((e) => {
          imprimir('Error al obrener datos', e)
          Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
        })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectorSeleccionado])

  return (
    <>
      {datosEntidades && (
        <FiltroSector
          nivelesDisponibles={datosEntidades}
          sectoresDisponibles={datosSectores}
          accionCorrecta={seleccionarSector}
        />
      )}
      {sectorSeleccionado && (
        <Grid
          container
          spacing={2}
          alignContent="center"
          alignItems="flex-start"
        >
          <Grid item md={4} xs={12}>
            <>Seleccione hasta 4 varibales para su visualizacion</>
            <Paper elevation={10} sx={{ padding: 2 }}>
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
              {Object.keys(estadoGraficos).map((key, indexGrafico) => (
                <Box
                  key={`${indexGrafico}-contenedor`}
                  sx={{ width: { md: '50%', xs: '100%' }, height: 'auto' }}
                >
                  <VistaGraficaSelecionada
                    id={`${estadoGraficos[key].titulo}-${indexGrafico}-grafico`}
                    codigoGrafica={estadoGraficos[key].codigoGrafica}
                    titulo={estadoGraficos[key].titulo}
                    subTitulo={estadoGraficos[key].subTitulo}
                    datos={estadoGraficos[key].datos}
                  />
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      )}
    </>
  )
}

export default DatosSectoriales
