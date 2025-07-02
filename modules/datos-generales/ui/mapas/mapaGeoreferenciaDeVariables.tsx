import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import 'leaflet/dist/leaflet.css'
import {
  Box,
  Drawer,
  Grid,
  Paper,
  SelectChangeEvent,
  Switch,
  Typography,
} from '@mui/material'
import { useForm } from 'react-hook-form'
import L from 'leaflet'
import { delay } from '../../../../common/utils'
import { Servicios } from '../../../../common/services'
import { Constantes } from '../../../../config'
import {
  EntidadCoordenadasType,
  mapaGobiernoAutonomoType,
  NivelGobiernoAutonomoData,
  NivelType,
} from '../../../admin/entidades/types/entidadesCRUDTypes'
import { FormInputDropdown } from '../../../../common/components/ui/form'
import { IconoTooltip } from '../../../../common/components/ui'
import Mapa from '../../../../common/components/ui/mapas/Mapa'

const ComponenteMapa = () => {
  const [mapaData, setMapaData] = useState<mapaGobiernoAutonomoType>()
  const [errorData, setErrorData] = useState<any>()
  const [loading, setLoading] = useState<boolean>(true)
  const [entidades, setEntidades] = useState<EntidadCoordenadasType[]>([])
  const [nivelesData, setNivelesData] = useState<NivelType[]>([])
  const referenciaMapa = useRef<L.Map | null>(null)
  const referenciaPoligonos = useRef<{ [key: string]: L.Polygon }>({})
  const referenciaPopup = useRef<L.Popup | null>(null)
  const [openPaper, setOpenPaper] = useState(false)
  const [showDrawer, setShowDrawer] = useState(false)
  //------
  const [mapWidth, setMapWidth] = useState('100%')
  const [switch1Activo, setSwitch1Activo] = useState(false)
  const [switch2Activo, setSwitch2Activo] = useState(false)
  //------
  const { control, watch, setValue } = useForm<
    EntidadCoordenadasType & { nivelGobierno: string }
  >({
    defaultValues: {
      id: '',
      nombre: '',
      codigoMefp: '',
      coordenadasGeograficas: [],
      nivelGobierno: 'GAD',
    },
  })
  const nivelGobiernoSeleccionado = watch('nivelGobierno')
  const entidadSeleccionada = watch('nombre')

  const centroMapa = [-16.2817, -57.3814]
  const zoomInicial = 5.5
  const zoomMinimo = 5
  const zoomMaximo = 13
  const estiloMapa = { height: '75vh', width: '98vw' }
  const colorMapaSeleccionado = '#f7931e'
  const colorMapaNoSeleccionado = '#50c0b2'
  const colorPrueba3 = '#00ff0088'
  const colorPrueba2 = '#0000ff88'
  const colorPrueba1 = '#ffff0088'

  const variablesPrueba1 = {
    discapacitados: 100,
    km: 546,
    codigoMefp: 902,
  }
  const variablesPrueba2 = {
    discapacitados: 99,
    km: 777,
    codigoMefp: 902,
  }

  //--------------
  const obtenerColorComparacion = () => {
    if (switch1Activo && switch2Activo) return colorPrueba3
    if (switch1Activo) return colorPrueba1
    if (switch2Activo) return colorPrueba2
    return colorMapaSeleccionado // color original del seleccionado
  }

  const repintarPoligonoSeleccionadoConColor = () => {
    const entidad = entidades.find((e) => e.nombre === entidadSeleccionada)
    Object.entries(referenciaPoligonos.current).forEach(([id, poligono]) => {
      if (entidad?.id === id) {
        poligono.setStyle({
          color: 'gray',
          fillColor: obtenerColorComparacion(),
          weight: 1,
          fillOpacity: 0.9,
        })
        poligono.bringToFront()
      } else {
        aplicarEstiloPoligonoNoSeleccionado(poligono)
      }
    })
  }

  const manejarCambioSwitch1 = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSwitch1Activo(event.target.checked)
  }

  const manejarCambioSwitch2 = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSwitch2Activo(event.target.checked)
  }

  useEffect(() => {
    repintarPoligonoSeleccionadoConColor()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [switch1Activo, switch2Activo, entidadSeleccionada])
  useEffect(() => {
    setSwitch1Activo(false)
    setSwitch2Activo(false)
  }, [entidadSeleccionada])
  //--------------

  const cargarTodosLosDatosGeograficos = async () => {
    try {
      await delay(1000)
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/entidad2/niveles`,
      })
      const datosMapa = respuesta.datos as mapaGobiernoAutonomoType
      setMapaData(datosMapa)

      const recurarNiveles: NivelType[] = []
      if (datosMapa) {
        Object.values(datosMapa).forEach((data: NivelGobiernoAutonomoData) => {
          if (data && data.codigo && data.nombre) {
            recurarNiveles.push({
              codigo: data.codigo,
              nombre: data.nombre,
            } as NivelType)
          }
        })
      }
      setNivelesData(recurarNiveles)
      if (datosMapa.GAD) {
        setEntidades(datosMapa.GAD.entidades)
      }
      setErrorData(null)
    } catch (e) {
      setErrorData(e)
    } finally {
      setLoading(false)
    }
  }
  const transformarCoordenadas = (
    coords: Array<[number, number]>
  ): Array<[number, number]> => {
    return coords.map(([longitud, latitud]) => [latitud, longitud])
  }
  const resetearVistaMapa = () => {
    if (referenciaMapa.current) {
      referenciaMapa.current.setView([centroMapa[0], centroMapa[1]], zoomMinimo)
    }
  }
  const actualizarEntidadesEnMapa = (
    tipoEntidad: keyof mapaGobiernoAutonomoType
  ) => {
    if (mapaData && mapaData[tipoEntidad]) {
      setEntidades(mapaData[tipoEntidad].entidades)
      setValue('nombre', '')
    }
  }
  const centrarPoligono = (idPoligono: string) => {
    const mapa = referenciaMapa.current
    const poligono = referenciaPoligonos.current[idPoligono]
    if (mapa && poligono) {
      poligono.off('dblclick')
      Object.entries(referenciaPoligonos.current).forEach(([, poly]) => {
        aplicarEstiloPoligonoNoSeleccionado(poly)
      })
      aplicarEstiloPoligonoSeleccionado(poligono)
      const bounds = poligono.getBounds()
      if (bounds.isValid()) {
        mapa.flyToBounds(bounds, {
          padding: [50, 50],
          duration: 1,
          easeLinearity: 0.25,
          maxZoom: 10,
        })
      }
    }
  }
  const aplicarEstiloPoligonoSeleccionado = (poligono: L.Polygon) => {
    poligono.setStyle({
      color: 'gray',
      fillColor: colorMapaSeleccionado,
      weight: 1,
      fillOpacity: 0.9,
    })
    poligono.bringToFront()
  }
  const aplicarEstiloPoligonoNoSeleccionado = (poligono: L.Polygon) => {
    poligono.setStyle({
      color: '#a3a19b',
      fillColor: colorMapaNoSeleccionado,
      fillOpacity: 0.1,
      weight: 1,
    })
  }
  const poligonosParaMapa = entidades.map((entidad, index) => ({
    id: entidad.id || `polygon-${index}`,
    positions: transformarCoordenadas(entidad.coordenadasGeograficas),
    pathOptions: {
      color: 'gray',
      fillColor: colorMapaNoSeleccionado,
      fillOpacity: 0.1,
      pane: 'sombreado',
    },
    onMount: (polygon: L.Polygon) => {
      if (entidad.id) {
        referenciaPoligonos.current[entidad.id] = polygon
        polygon.on('mouseover', (e: L.LeafletMouseEvent) =>
          hoverPoligonoCursorEncima(e, entidad)
        )
        polygon.on('mouseout', () => hoverPoligonoCursorFuera(entidad))
        polygon.on('dblclick', () => ingresarConDobleClick(entidad))
      }
    },
  }))

  const ingresarConDobleClick = (entidad: EntidadCoordenadasType) => {
    if (entidad.id) {
      centrarPoligono(entidad.id)
    }
    let nivelCorrespondiente: string | undefined
    if (mapaData) {
      for (const nivelGobiernoAutonomo in mapaData) {
        if (
          Object.prototype.hasOwnProperty.call(mapaData, nivelGobiernoAutonomo)
        ) {
          const nivelData =
            mapaData[nivelGobiernoAutonomo as keyof mapaGobiernoAutonomoType]
          if (
            nivelData &&
            nivelData.entidades.some((e) => e.id === entidad.id)
          ) {
            nivelCorrespondiente = nivelData.codigo
            break
          }
        }
      }
    }
    if (nivelCorrespondiente) {
      setValue('nombre', entidad.nombre, { shouldValidate: true })
    }
  }
  const hoverPoligonoCursorEncima = (
    event: L.LeafletMouseEvent,
    entidad: EntidadCoordenadasType
  ) => {
    const mapa = referenciaMapa.current
    if (!mapa || !entidad.id) return
    if (entidad.nombre !== entidadSeleccionada) return
    const contenido = `
  <div>
    <strong>${entidad.nombre}</strong><br/>
    Código MEFP: ${entidad.codigoMefp}<br/>
    ${
      switch1Activo
        ? `
      <hr/><b>Comparación 1</b><br/>
      Discapacitados: ${variablesPrueba1.discapacitados}<br/>
      KM: ${variablesPrueba1.km}<br/>
    `
        : ''
    }
    ${
      switch2Activo
        ? `
      <hr/><b>Comparación 2</b><br/>
      Discapacitados: ${variablesPrueba2.discapacitados}<br/>
      KM: ${variablesPrueba2.km}<br/>
    `
        : ''
    }
  </div>
`

    if (referenciaPopup.current) {
      mapa.closePopup(referenciaPopup.current)
      referenciaPopup.current = null
    }
    const popup = L.popup({
      closeButton: false,
      autoPan: false,
    })
      .setLatLng(event.latlng)
      .setContent(contenido)
      .openOn(mapa)

    referenciaPopup.current = popup
  }
  const hoverPoligonoCursorFuera = (entidad: EntidadCoordenadasType) => {
    const mapa = referenciaMapa.current
    if (!mapa || !entidad.id) return
    if (referenciaPopup.current) {
      mapa.closePopup(referenciaPopup.current)
      referenciaPopup.current = null
    }
  }
  const accionarDrawer = () => {
    setMapWidth(showDrawer ? '100%' : '80%')
    setShowDrawer(!showDrawer)
    const entidadActual = watch('nombre')

    setTimeout(() => {
      if (referenciaMapa.current) {
        referenciaMapa.current.invalidateSize()
        Object.entries(referenciaPoligonos.current).forEach(([id, poly]) => {
          const entidadCorresp = entidades.find((e) => e.id === id)
          if (entidadCorresp && entidadCorresp.nombre === entidadActual) {
            aplicarEstiloPoligonoSeleccionado(poly)
          } else {
            aplicarEstiloPoligonoNoSeleccionado(poly)
          }
        })
      }
    }, 0)
  }

  useEffect(() => {
    cargarTodosLosDatosGeograficos()
  }, [])
  useEffect(() => {
    setTimeout(() => {
      const currentMap = referenciaMapa.current
      if (currentMap) {
        currentMap.invalidateSize()
      }
    }, 500)
  }, [loading])
  useEffect(() => {
    if (entidadSeleccionada && entidades.length > 0) {
      const entidad = entidades.find((e) => e.nombre === entidadSeleccionada)
      if (entidad?.id && referenciaPoligonos.current[entidad.id]) {
        centrarPoligono(entidad.id)
      } else {
        setTimeout(() => {
          if (entidad?.id && referenciaPoligonos.current[entidad.id]) {
            centrarPoligono(entidad.id)
          }
        }, 500)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entidadSeleccionada, entidades])
  useEffect(() => {
    if (entidades.length === 0) return
    const todosMontados = entidades.every(
      (entidad) => entidad.id && referenciaPoligonos.current[entidad.id]
    )
    if (todosMontados && entidadSeleccionada) {
      const entidad = entidades.find((e) => e.nombre === entidadSeleccionada)
      if (entidad?.id) {
        centrarPoligono(entidad.id)
      }
    } else {
      const timeout = setTimeout(() => {
        const entidad = entidades.find((e) => e.nombre === entidadSeleccionada)
        if (entidad?.id && referenciaPoligonos.current[entidad.id]) {
          centrarPoligono(entidad.id)
        }
      }, 300)
      return () => clearTimeout(timeout)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entidades, entidadSeleccionada])
  useEffect(
    () => {
      if (nivelGobiernoSeleccionado && mapaData) {
        const selectedNivel = nivelesData.find(
          (nivel) => nivel.codigo === nivelGobiernoSeleccionado
        )
        if (selectedNivel) {
          let tipoEntidad: keyof mapaGobiernoAutonomoType
          switch (selectedNivel.codigo) {
            case 'GAD':
              tipoEntidad = 'GAD'
              break
            case 'GAM':
              tipoEntidad = 'GAM'
              break
            case 'GAR':
              tipoEntidad = 'GAR'
              break
            case 'GAIOC':
              tipoEntidad = 'GAIOC'
              break
            default:
              setEntidades([])
              return
          }
          actualizarEntidadesEnMapa(tipoEntidad)
        } else {
          setEntidades([])
        }
      } else if (!nivelGobiernoSeleccionado && mapaData && !loading) {
      }
    }, //eslint-disable-next-line react-hooks/exhaustive-deps
    [nivelGobiernoSeleccionado, mapaData, nivelesData]
  )

  return (
    <Box>
      <Grid container spacing={{ xs: 2, sm: 2, md: 2 }}>
        <Grid item xs={12} sm={12} md={4} mb={2} ml={1}>
          <FormInputDropdown
            id="1"
            name="nivelGobierno"
            control={control}
            label={loading ? 'Cargando niveles...' : 'Nivel Gobierno Autonomo'}
            disabled={loading || nivelesData.length === 0}
            options={
              nivelesData && Array.isArray(nivelesData)
                ? nivelesData.map((nivel) => ({
                    key: nivel.codigo,
                    value: nivel.codigo,
                    label: nivel.nombre,
                  }))
                : []
            }
          ></FormInputDropdown>
        </Grid>
        <Grid item xs={12} sm={12} md={4}>
          <FormInputDropdown
            id="Tipo de gobierno"
            name="nombre"
            control={control}
            label="Seleccionar Gobierno Autonomo"
            disabled={loading}
            options={entidades
              .sort((a, b) => a.codigoMefp.localeCompare(b.codigoMefp))
              .map((entidadOption) => ({
                key: entidadOption.id,
                value: entidadOption.nombre,
                label: `${entidadOption.codigoMefp} - ${entidadOption.nombre}`,
              }))}
            onChange={(e: SelectChangeEvent) => {
              setValue('nombre', e.target.value as string)
            }}
          ></FormInputDropdown>
        </Grid>
        <Grid item xs={12} sm={12} md={3} sx={{ mt: 3 }}>
          <IconoTooltip
            color="secondary"
            titulo="Ver Mapa Completo"
            icono="travel_explore"
            accion={() => {
              resetearVistaMapa()
            }}
            name="Mostrar Informacion"
            id=""
          ></IconoTooltip>
          <IconoTooltip
            color="info"
            titulo={
              openPaper ? 'Ocultar Datos Generales' : 'Mostrar Datos Generales'
            }
            icono={openPaper ? 'visibility_off' : 'visibility'}
            accion={() => {
              if (!openPaper) {
                setOpenPaper(!openPaper)
                accionarDrawer()
              } else {
                resetearVistaMapa()
                setOpenPaper(!openPaper)
                accionarDrawer()
              }
            }}
            name="Mostrar Datos"
            id=""
          ></IconoTooltip>
          {openPaper && (
            <Paper
              sx={{
                position: 'absolute',
                m: 2,
                p: 0,
                bgcolor: 'background.paper',
                boxShadow: 3,
                width: 400,
                borderRadius: 2,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                maxHeight: 'calc(90vh - 90px)',
              }}
            >
              <Box
                sx={{
                  bgcolor: '#32867c',
                  color: 'white',
                  p: 1.5,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexShrink: 0,
                }}
              >
                <Typography variant="h6" component="div">
                  DATOS DE PRUEBA, solo enlazo gobierno autonomo
                </Typography>
              </Box>
              <Box
                p={2}
                sx={{
                  overflowY: 'auto',
                  flexGrow: 1,
                }}
              >
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mt: 1, mb: 1 }}
                >
                  <Typography variant="subtitle2">ÓRGANO EJECUTIVO</Typography>
                </Box>
                <Grid container spacing={0}>
                  <Grid item xs={12}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 1,
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                      }}
                    >
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ textAlign: 'left', flex: 0.3 }}
                      >
                        Gobierno Autónomo
                      </Typography>
                      <Typography
                        variant="body2"
                        fontWeight="bold"
                        sx={{ textAlign: 'left', flex: 0.7 }}
                      >
                        {entidadSeleccionada || 'No seleccionado'}
                      </Typography>
                    </Paper>
                    {[
                      {
                        title: 'Organizacion Politica',
                        content: 'PN o Por Narnia',
                      },
                      {
                        title: 'Nombre Autoridad',
                        content: 'Simon Bolivar',
                      },
                      {
                        title: 'Votacion (%)',
                        content: '70',
                      },
                    ].map((item, index) => (
                      <Paper
                        key={index}
                        variant="outlined"
                        sx={{
                          p: 1,
                          display: 'flex',
                          flexDirection: 'row',
                          justifyContent: 'flex-start',
                          alignItems: 'center',
                        }}
                      >
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ textAlign: 'left', flex: 0.3 }}
                        >
                          {item.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          fontWeight="bold"
                          sx={{ textAlign: 'left', flex: 0.7 }}
                        >
                          {item.content}
                        </Typography>
                      </Paper>
                    ))}
                  </Grid>
                </Grid>
                <Typography variant="subtitle2" sx={{ mt: 1, mb: 1 }}>
                  INTERSECCION
                </Typography>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 1,
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Typography
                        variant="body2"
                        fontWeight="bold"
                        textAlign="left"
                        sx={{ textAlign: 'left', flex: 0.7 }}
                      >
                        Datos de comparacion 1
                      </Typography>
                      <Switch
                        sx={{ flex: 0.1 }}
                        checked={switch1Activo}
                        onChange={manejarCambioSwitch1}
                      ></Switch>
                    </Paper>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 1,
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Typography
                        variant="body2"
                        fontWeight="bold"
                        textAlign="left"
                        sx={{ textAlign: 'left', flex: 0.7 }}
                      >
                        Datos de comparacion 2
                      </Typography>
                      <Switch
                        sx={{ flex: 0.1 }}
                        checked={switch2Activo}
                        onChange={manejarCambioSwitch2}
                      ></Switch>
                    </Paper>
                  </Grid>
                </Grid>
                <Typography variant="subtitle2" sx={{ mt: 1, mb: 1 }}>
                  POBLACION
                </Typography>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 1,
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ textAlign: 'left', flex: 0.3 }}
                      >
                        CENSO-2012 (Habitantes)
                      </Typography>
                      <Typography
                        variant="body2"
                        fontWeight="bold"
                        textAlign="left"
                        sx={{ textAlign: 'left', flex: 0.7 }}
                      >
                        123456
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>

                <Typography variant="subtitle2" sx={{ mt: 1, mb: 1 }}>
                  SUPERFICIE
                </Typography>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 1,
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ textAlign: 'left', flex: 0.3 }}
                      >
                        Superficie (km<sup>2</sup>)
                      </Typography>
                      <Typography
                        variant="body2"
                        fontWeight="bold"
                        textAlign="left"
                        sx={{ textAlign: 'left', flex: 0.7 }}
                      >
                        65451.5
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </Box>
            </Paper>
          )}
        </Grid>
        <Box style={{ display: 'flex', width: '95%' }} ml={5}>
          <Box
            style={{
              width: estiloMapa.width,
              transition: 'width 0.3 ease-in-out ',
              overflow: 'hidden',
            }}
          >
            <Mapa
              height={estiloMapa.height}
              width="100%"
              id="mapa-entidades"
              error={errorData}
              cargando={loading}
              mapRef={referenciaMapa}
              centro={centroMapa}
              zoom={zoomInicial}
              maxZoom={zoomMaximo}
              minZoom={zoomMinimo}
              poligonoDatos={poligonosParaMapa}
            />
          </Box>
          {showDrawer && (
            <Box style={{ width: '45%', transition: 'width 0.3s ease-in-out' }}>
              <Drawer variant="persistent"></Drawer>
            </Box>
          )}
        </Box>
      </Grid>
    </Box>
  )
}

const ComponenteMapaDinamico = dynamic(() => Promise.resolve(ComponenteMapa), {
  ssr: false,
})

export default ComponenteMapaDinamico
