import { useEffect, useRef, useState } from 'react'
import 'leaflet/dist/leaflet.css'
import { Box, Grid, Typography } from '@mui/material'
import L from 'leaflet'
import Mapa from '../../../../common/components/ui/mapas/Mapa'
import {
  DatosGeneralesType,
  EntidadCoordenadasType,
} from '../../../admin/entidades/types/entidadesCRUDTypes'
import PaperDatosGenerales from './paperDatosGenerales'
import { Servicios } from '../../../../common/services'
import { Constantes } from '../../../../config'
import { imprimir } from '../../../../common/utils/imprimir'

interface MapaDatosGeneralesProps {
  entidadesParaMostrar: EntidadCoordenadasType[]
  entidadSeleccionadaParaDestacar: EntidadCoordenadasType | null
  recuperarDatos: boolean
  reseteoVISta: () => void
  abrirPanel: boolean
  accionarPanel: () => void
  enDobleClickAlPoligono: (entidad: EntidadCoordenadasType) => void
  nivelGobierno: string
}

const MapaDatosGenerales: React.FC<MapaDatosGeneralesProps> = ({
  entidadesParaMostrar,
  entidadSeleccionadaParaDestacar,
  recuperarDatos: loadingData,
  reseteoVISta: onResetView,
  abrirPanel: openPanel,
  accionarPanel: onTogglePanel,
  enDobleClickAlPoligono: onPolygonDoubleClick,
  nivelGobierno,
}) => {
  const referenciaMapa = useRef<L.Map | null>(null)
  const referenciaPoligonos = useRef<{ [key: string]: L.Polygon }>({})
  const referenciaPopup = useRef<L.Popup | null>(null)
  const [mostrarDrawer, setMostrarDrawer] = useState(false)
  const [datosGenerales, setDatosGenerales] =
    useState<DatosGeneralesType | null>(null)
  const [cargandoDatos, setCargandoDatos] = useState(false)

  const centroMapa = [-16.4817, -57.3814]
  const zoomPorDefecto = 5.5
  const zoomMinimo = 5
  const zoomMaximo = 13
  const estiloMapa = { height: '72vh', width: '100vw' }
  const colorMapaSeleccionado = '#f7931e'
  const colorMapaNoSeleccionado = '#50c0b2'
  const [actualCentroDelMapa] = useState<number[]>(centroMapa)
  const [actualZoom] = useState<number>(zoomPorDefecto)

  const transformarCoordenadas = (
    coords: Array<[number, number]>
  ): Array<[number, number]> => {
    return coords.map(([longitud, latitud]) => [latitud, longitud])
  }

  const manejarReseteoDeMapa = () => {
    if (referenciaMapa.current) {
      referenciaMapa.current.setView(
        centroMapa as [number, number],
        zoomPorDefecto
      )
      Object.values(referenciaPoligonos.current).forEach((poly) =>
        aplicarEstiloPoligonoNoSeleccionado(poly)
      )
    }
    onResetView()
  }

  const aplicarEstiloPoligonoSeleccionado = (poligono: L.Polygon) => {
    if (poligono) {
      poligono.setStyle({
        color: 'black',
        fillColor: colorMapaSeleccionado,
        weight: 1,
        fillOpacity: 0.9,
      })
      poligono.bringToFront()
    }
  }

  const aplicarEstiloPoligonoNoSeleccionado = (poligono: L.Polygon) => {
    if (poligono) {
      poligono.setStyle({
        color: '#a3a19b',
        fillColor: colorMapaNoSeleccionado,
        fillOpacity: 0.1,
        weight: 1,
      })
    }
  }

  const centrarPoligonoPersistente = (idPoligono: string) => {
    const mapa = referenciaMapa.current
    const poligono = referenciaPoligonos.current[idPoligono]
    if (mapa && poligono) {
      Object.values(referenciaPoligonos.current).forEach((p) =>
        aplicarEstiloPoligonoNoSeleccionado(p)
      )
      aplicarEstiloPoligonoSeleccionado(poligono)
      const bounds = poligono.getBounds()
      mapa.flyToBounds(bounds, {
        maxZoom: 8,
        duration: 2,
        easeLinearity: 0.1,
      })
    }
  }

  const cargarDatosGenerales = async (idEntidad: string) => {
    if (!idEntidad) return

    setCargandoDatos(true)

    try {
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/entidad2/datosGenerales/${idEntidad}`,
      })
      setDatosGenerales(respuesta.datos)
    } catch (error) {
      imprimir('Error al cargar datos generales:', error)
      setDatosGenerales(null)
    } finally {
      setCargandoDatos(false)
    }
  }

  const poligonosParaMapa = entidadesParaMostrar.map((entidad, index) => ({
    id: entidad.id || `polygon-${index}`,
    positions: transformarCoordenadas(entidad.coordenadasGeograficas),
    pathOptions: {
      color: 'black',
      fillColor:
        entidadSeleccionadaParaDestacar?.id === entidad.id
          ? colorMapaSeleccionado
          : colorMapaNoSeleccionado,
      fillOpacity: 0.8,
      pane: 'sombreado',
      weight: 0.5,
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

  const hoverPoligonoCursorEncima = (
    event: L.LeafletMouseEvent,
    entidad: EntidadCoordenadasType
  ) => {
    const mapa = referenciaMapa.current
    if (!mapa || !entidad.id) return
    const contenido = `
      <div>
        <strong>${entidad.nombre}</strong><br/>
        Código MEFP: ${entidad.codigoMefp}<br/>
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

  const centrarPoligono = (idPoligono: string) => {
    const mapa = referenciaMapa.current
    const poligono = referenciaPoligonos.current[idPoligono]
    if (mapa && poligono) {
      poligono.off('dblclick')
      Object.entries(referenciaPoligonos.current).forEach(([, poly]) => {
        aplicarEstiloPoligonoNoSeleccionado(poly)
      })
      aplicarEstiloPoligonoSeleccionado(poligono)
      const bordes = poligono.getBounds()
      if (bordes.isValid()) {
        mapa.flyToBounds(bordes, {
          duration: 2,
          easeLinearity: 0.5,
          maxZoom: 8,
        })
      }
    }
  }
  const hoverPoligonoCursorFuera = (entidad: EntidadCoordenadasType) => {
    const mapa = referenciaMapa.current
    if (!mapa || !entidad.id) return
    if (referenciaPopup.current) {
      mapa.closePopup(referenciaPopup.current)
      referenciaPopup.current = null
    }
  }

  const ingresarConDobleClick = (entidad: EntidadCoordenadasType) => {
    if (entidad?.codigoMefp) {
      centrarPoligono(entidad.id)
      onPolygonDoubleClick(entidad)
    }
  }

  useEffect(() => {
    setMostrarDrawer(openPanel)
    setTimeout(() => {
      if (referenciaMapa.current) {
        referenciaMapa.current.invalidateSize()
      }
    }, 0)
  }, [openPanel])

  useEffect(() => {
    if (!entidadSeleccionadaParaDestacar || entidadesParaMostrar.length === 0) {
      Object.values(referenciaPoligonos.current).forEach((poly) =>
        aplicarEstiloPoligonoNoSeleccionado(poly)
      )
      setDatosGenerales(null)
      return
    }

    cargarDatosGenerales(entidadSeleccionadaParaDestacar.id)

    const poligono =
      referenciaPoligonos.current[entidadSeleccionadaParaDestacar.id]
    if (poligono) {
      centrarPoligonoPersistente(entidadSeleccionadaParaDestacar.id)
    } else {
      const timeout = setTimeout(() => {
        const poligonoRetry =
          referenciaPoligonos.current[entidadSeleccionadaParaDestacar.id]
        if (poligonoRetry) {
          centrarPoligonoPersistente(entidadSeleccionadaParaDestacar.id)
        }
      }, 300)

      return () => clearTimeout(timeout)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entidadSeleccionadaParaDestacar, entidadesParaMostrar])

  return (
    <Box
      sx={{
        display: 'flex',
        width: '100%',
        height: '74vh',
        position: 'relative',
        boxShadow: 1,
      }}
    >
      <Grid container spacing={0} sx={{ height: '100%', width: '100%', p: 1 }}>
        <Grid
          item
          xs={mostrarDrawer ? 8 : 12}
          sx={{
            transition: 'width 0.3s ease-in-out',
            height: '100%',
            position: 'relative',
          }}
        >
          {loadingData ? (
            <Grid
              container
              justifyContent="center"
              alignItems="center"
              style={{ ...estiloMapa }}
            >
              <Typography variant="h6">Cargando mapa...</Typography>
            </Grid>
          ) : (
            <Mapa
              height={estiloMapa.height}
              width="100%"
              id="mapa-datos-generales-view"
              mapRef={referenciaMapa}
              centro={actualCentroDelMapa}
              zoom={actualZoom}
              maxZoom={zoomMaximo}
              minZoom={zoomMinimo}
              poligonoDatos={poligonosParaMapa}
            />
          )}
        </Grid>
        {mostrarDrawer && (
          <Grid
            item
            xs={4}
            sx={{
              height: '100%',
              overflow: 'auto',
              position: 'relative',
            }}
          >
            <PaperDatosGenerales
              entidadSeleccionadaParaDestacar={entidadSeleccionadaParaDestacar}
              datosGenerales={datosGenerales}
              cargandoDatos={cargandoDatos}
              openPanel={openPanel}
              onTogglePanel={onTogglePanel}
              onResetView={manejarReseteoDeMapa}
              nivelGobierno={nivelGobierno}
            />
          </Grid>
        )}
      </Grid>
    </Box>
  )
}

export default MapaDatosGenerales
