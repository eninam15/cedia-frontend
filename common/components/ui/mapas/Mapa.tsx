import {
  MapContainer,
  TileLayer,
  useMap,
  useMapEvents,
  ZoomControl,
} from 'react-leaflet'
import { LatLngExpression, LeafletMouseEvent, Map } from 'leaflet'
import { ReactNode, RefObject, useEffect } from 'react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import Poligono from './Poligono'

interface MapaProps {
  mapRef: RefObject<Map>
  centro?: number[]
  onZoomed?: (zoom: number, center: number[]) => void
  onClick?: (center: number[], zoom: number) => void
  height?: number | string
  width?: number | string
  zoom?: number
  id: string
  cargando?: boolean
  error?: boolean
  children?: ReactNode
  markers?: ReactNode
  zoomControl?: boolean
  scrollWheelZoom?: boolean
  maxZoom?: number
  minZoom?: number
  poligonoDatos?: PoligonoData[]
}

export interface PoligonoData {
  id: string | number
  positions: LatLngExpression[] | LatLngExpression[][]
  pathOptions?: {
    color?: string
    fillColor?: string
    fillOpacity?: number
    weight?: number
    pane?: string
  }
  onClick?: (e: LeafletMouseEvent) => void
  onMount?: (polygon: L.Polygon) => void
}

const Mapa = ({
  mapRef,
  markers,
  centro = [-15.405356227442883, -66.15823659326952],
  height = '78vh',
  width = '100%',
  onClick,
  id,
  zoom = 6,
  maxZoom = 19,
  minZoom = 5.5,
  scrollWheelZoom = false,
  zoomControl = false,
  poligonoDatos: polygonsData,
}: MapaProps) => {
  const ChangeMapView = () => {
    const map = useMap()

    map.flyTo([centro[0], centro[1]], zoom)

    const mapEvents = useMapEvents({
      click: (e) => {
        if (onClick) {
          onClick([e.latlng.lat, e.latlng.lng], mapEvents.getZoom())
        }
      },
    })
    return null
  }

  useEffect(() => {
    if (mapRef?.current) {
      mapRef?.current.flyTo([centro[0], centro[1]], zoom)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom])

  useEffect(() => {
    if (mapRef.current) {
      const limites = mapRef.current.getBounds()
      mapRef.current.setMaxBounds(limites)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapRef.current])
  return (
    <>
      <div>
        <MapContainer
          id={id}
          ref={mapRef}
          maxZoom={maxZoom}
          minZoom={minZoom}
          center={[Number(centro[0]), Number(centro[1])]}
          zoom={zoom}
          scrollWheelZoom={scrollWheelZoom}
          zoomControl={zoomControl}
          style={{ height: height, width: width }}
        >
          <ChangeMapView />
          <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            crossOrigin=""
          />
          <ZoomControl
            zoomInTitle="Acercar"
            zoomOutTitle="Alejar"
            position="topleft"
          />
          {markers}
          {polygonsData &&
            polygonsData.map((polygon) => (
              <Poligono
                key={polygon.id}
                positions={polygon.positions}
                pathOptions={polygon.pathOptions}
                onClick={polygon.onClick}
                onMount={polygon.onMount}
              />
            ))}
        </MapContainer>
      </div>
    </>
  )
}

export default Mapa
