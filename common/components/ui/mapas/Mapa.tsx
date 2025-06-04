import {
  MapContainer,
  TileLayer,
  useMap,
  useMapEvents,
  ZoomControl,
  Polygon as LeafletPolygon,
} from 'react-leaflet'
import { LatLngExpression, Map } from 'leaflet'
import { ReactNode, RefObject, useEffect, useRef } from 'react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

export interface MapaProps {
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
  onClick?: (e: any) => void
  onMount?: (polygon: L.Polygon) => void
}
export interface PoligonoProps {
  positions: LatLngExpression[] | LatLngExpression[][]
  pathOptions?: {
    color?: string
    fillColor?: string
    fillOpacity?: number
    weight?: number
  }
  onClick?: (e: any) => void
  onMouseOver?: (e: any) => void
  onMouseOut?: (e: any) => void
  onMount?: (polygon: L.Polygon) => void
}
const Poligono = ({
  positions,
  pathOptions = {
    color: 'black',
    fillColor: 'lightblue',
    fillOpacity: 0.5,
    weight: 3,
  },
  onClick,
  onMouseOver,
  onMouseOut,
  onMount,
}: PoligonoProps) => {
  const polygonRef = useRef<L.Polygon>(null)
  useEffect(() => {
    if (polygonRef.current && onMount) {
      onMount(polygonRef.current)
    }
  }, [onMount])
  return (
    <LeafletPolygon
      ref={polygonRef}
      positions={positions}
      pathOptions={pathOptions}
      eventHandlers={{
        click: onClick,
        mouseover: onMouseOver,
        mouseout: onMouseOut,
      }}
    />
  )
}
const Mapa = ({
  mapRef,
  markers,
  centro = [-17.405356227442883, -66.15823659326952],
  height = 400,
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
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <ZoomControl
            zoomInTitle="Acercar"
            zoomOutTitle="Alejar"
            position={'topleft'}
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
        {/* <Typography>{`${[Number(centro[0]), Number(centro[1])]}`}</Typography> */}
      </div>
    </>
  )
}
export default Mapa
