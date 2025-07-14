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
  reseteoVista: () => void
  abrirPanel: boolean
  accionarPanel: () => void
  enDobleClickAlPoligono: (entidad: EntidadCoordenadasType) => void
  nivelGobierno: string
}

const MapaDatosGenerales: React.FC<MapaDatosGeneralesProps> = ({
  entidadesParaMostrar,
  entidadSeleccionadaParaDestacar,
  recuperarDatos: loadingData,
  reseteoVista: onResetView,
  abrirPanel: openPanel,
  accionarPanel: onTogglePanel,
  enDobleClickAlPoligono: onPolygonDoubleClick,
  nivelGobierno,
}) => {
  const referenciaMapa = useRef<L.Map | null>(null)
  const referenciaPoligonos = useRef<{ [key: string]: L.Polygon }>({})
  const referenciaPopup = useRef<L.Popup | null>(null)
  const [mostrarDrawer, setMostrarDrawer] = useState<boolean>(false)
  const [datosGenerales, setDatosGenerales] =
    useState<DatosGeneralesType | null>(null)
  const [cargandoDatos, setCargandoDatos] = useState<boolean>(false)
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
    }
    onResetView()
  }

  const aplicarEstiloPoligonoSeleccionado = (poligono: L.Polygon) => {
    if (poligono) {
      poligono.setStyle({
        color: 'black',
        fillColor: colorMapaSeleccionado,
        weight: 2,
        fillOpacity: 0.9,
      })
      poligono.bringToFront()
    }
  }

  const cargarDatosGenerales = async (idEntidad: string) => {
    if (!idEntidad) {
      return
    }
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
      color: 'gray',
      fillColor:
        entidadSeleccionadaParaDestacar?.id === entidad.id
          ? colorMapaSeleccionado
          : colorMapaNoSeleccionado,
      fillOpacity: 0.1,
      pane: 'sombreado',
      weight: 0.5,
    },
    onMount: (poligono: L.Polygon) => {
      if (entidad.id) {
        referenciaPoligonos.current[entidad.id] = poligono
        poligono.on('mouseover', (e: L.LeafletMouseEvent) =>
          mostrarInformacionEnPoligono(e, entidad)
        )
        poligono.on('mouseout', () => ocultarInformacionEnPoligono(entidad))
        poligono.on('dblclick', () => ingresarConDobleClick(entidad))
      }
    },
  }))

  const mostrarInformacionEnPoligono = (
    event: L.LeafletMouseEvent,
    entidad: EntidadCoordenadasType
  ) => {
    const mapa = referenciaMapa.current
    if (!mapa || !entidad.id) {
      return
    }
    const contenido = `
      <div>
        <strong>${entidad.nombre}</strong><br/>
        Código MEFP: ${entidad.codigoMefp}<br/>
      </div>
    `
    const popUp = referenciaPopup.current
    if (popUp) {
      mapa.closePopup(popUp)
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

  const ocultarInformacionEnPoligono = (entidad: EntidadCoordenadasType) => {
    const mapa = referenciaMapa.current
    if (!mapa || !entidad.id) {
      return
    }
    if (referenciaPopup.current) {
      mapa.closePopup(referenciaPopup.current)
      referenciaPopup.current = null
    }
  }

  const centrarPoligono = (idPoligono: string) => {
    const mapa = referenciaMapa.current
    const poligono = referenciaPoligonos.current[idPoligono]
    if (mapa && poligono) {
      poligono.off('dblclick')
      aplicarEstiloPoligonoSeleccionado(poligono)
      const bordes = poligono.getBounds()
      if (bordes.isValid()) {
        mapa.flyToBounds(bordes, {
          duration: 1,
          easeLinearity: 0.5,
          maxZoom: 8,
        })
      }
      mapa.setMaxBounds(mapa.getBounds())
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
    const entidad = entidadSeleccionadaParaDestacar
    if (!entidad || entidadesParaMostrar.length === 0) {
      setDatosGenerales(null)
    } else {
      cargarDatosGenerales(entidad.id)

      const poligono = referenciaPoligonos.current[entidad.id]
      if (poligono) {
        centrarPoligono(entidad.id)
        return
      }
      const tiempo = setTimeout(() => {
        const reintentar = referenciaPoligonos.current[entidad.id]
        if (reintentar) {
          centrarPoligono(entidad.id)
        }
      }, 300)

      return () => clearTimeout(tiempo)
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
        p: 0.5,
        overflowY: 'hidden',
      }}
    >
      <Grid container spacing={0} sx={{ height: '100%', width: '100%' }}>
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
