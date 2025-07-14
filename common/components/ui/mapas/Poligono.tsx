import { LatLngExpression, LeafletMouseEvent } from 'leaflet'
import { useEffect, useRef } from 'react'
import { Polygon as LeafletPolygon } from 'react-leaflet'
import L from 'leaflet'

interface PoligonoProps {
  positions: LatLngExpression[] | LatLngExpression[][]
  pathOptions?: {
    color?: string
    fillColor?: string
    fillOpacity?: number
    weight?: number
  }
  onClick?: (e: LeafletMouseEvent) => void
  onMouseOver?: (e: LeafletMouseEvent) => void
  onMouseOut?: (e: LeafletMouseEvent) => void
  onMount?: (polygon: L.Polygon) => void
}

const Poligono = ({
  positions,
  pathOptions = {
    color: 'gray',
    fillColor: '#primary',
    fillOpacity: 0.1,
    weight: 1,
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

export default Poligono
