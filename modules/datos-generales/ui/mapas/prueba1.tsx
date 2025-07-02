import { useEffect, useState } from 'react'
import { GeoJSON } from 'react-leaflet'
import type { GeoJsonObject } from 'geojson'

const CapaGeoJSON = () => {
  const [datosGeoJSON, setDatosGeoJSON] = useState<GeoJsonObject | null>(null)

  useEffect(() => {
    fetch('/home/orion/Descargas/gadm41_BOL_0.json')
      .then((res) => res.json())
      .then((data) => setDatosGeoJSON(data))
  }, [])

  return datosGeoJSON ? <GeoJSON data={datosGeoJSON} /> : null
}
