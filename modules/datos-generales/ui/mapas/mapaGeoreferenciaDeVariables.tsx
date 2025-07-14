import { LatLngExpression, LatLngTuple } from 'leaflet'
import dynamic from 'next/dynamic'
import React, { useEffect, useRef, useState } from 'react'
import 'leaflet/dist/leaflet.css'
import { Box, Grid, Typography } from '@mui/material'
import L from 'leaflet'
import { EntidadCoordenadasType } from '../../../admin/entidades/types/entidadesCRUDTypes'
import Mapa from '../../../../common/components/ui/mapas/Mapa'
import PaperGeoreferenciaDeVariables from './paperGeoreferenciaDeVariables'
import { SectorMapaType } from '../../types/sectorTypes'

interface MapaGeoreferenciaDeVariablesProps {
  entidadesParaMostrar: EntidadCoordenadasType[]
  entidadSeleccionadaParaDestacar: EntidadCoordenadasType | null
  recuperarDatos: boolean
  abrirPanel: boolean
  accionarPanel: () => void
  nivelGobierno: string
  sectorSeleccionado?: string | null
  sectorSeleccionadoObjeto?: SectorMapaType | null
}

const MapaGeoreferenciaDeVariables: React.FC<
  MapaGeoreferenciaDeVariablesProps
> = ({
  entidadesParaMostrar,
  entidadSeleccionadaParaDestacar,
  recuperarDatos: loadingData,
  abrirPanel,
  sectorSeleccionadoObjeto,
}) => {
  const [showDrawer, setShowDrawer] = useState<boolean>(false)
  const [idSeleccionadoSwitch1, setIdSeleccionadoSwitch1] = useState<string[]>(
    []
  )
  const [idSeleccionadoSwitch2, setIdSeleccionadoSwitch2] = useState<string[]>(
    []
  )
  const [
    mostrarInformacionDeEntidadPintada,
    setMostrarInformacionDeEntidadPintada,
  ] = useState<EntidadCoordenadasType | null>(null)
  const [hoverLatLng, setHoverLatLng] = useState<L.LatLng | null>(null)

  const referenciaMapa = useRef<L.Map | null>(null)
  const referenciaInformacionEmergente = useRef<L.Popup | null>(null)
  const referenciaPoligonos = useRef<Record<string, L.Polygon>>({})

  const centroMapa = [-16.2817, -57.3814]
  const zoomInicial = 5
  const zoomMinimo = 5
  const zoomMaximo = 13
  const estiloMapa = { height: '80vh', width: '100vw' }

  const colorSwitch1 = '#FFFF00'
  const colorSwitch2 = '#0000FF'
  const colorCoincidencia = '#008000'
  const cuandoNoResalte = '#a3a19b'
  const colorParaDetalles = '#f7931e'

  const manejarEntidaesMarcadasSwitch1 = (id: string[]) => {
    setIdSeleccionadoSwitch1(id)
  }

  const manejarEntidaesMarcadasSwitch2 = (id: string[]) => {
    setIdSeleccionadoSwitch2(id)
  }

  const mostrarInformacion = (
    entidad: EntidadCoordenadasType,
    latlng: L.LatLng
  ) => {
    const mapa = referenciaMapa.current
    if (!mapa || !entidad.id) return

    const seleccionarSwitch1 = idSeleccionadoSwitch1.includes(entidad.id)
    const seleccionarSwitch2 = idSeleccionadoSwitch2.includes(entidad.id)

    const detalleSwitch1: string[] = []
    const detalleSwitch2: string[] = []

    sectorSeleccionadoObjeto?.subsectores?.forEach((subsector) => {
      subsector.variables?.forEach((variable) => {
        variable.subvariables?.forEach((subvariable) => {
          subvariable.registros?.forEach((registro) => {
            if (registro.idEntidad === entidad.id) {
              if (seleccionarSwitch1) {
                detalleSwitch1.push(
                  `<strong>${subvariable.nombre}:</strong> ${registro.valor}`
                )
              }
              if (seleccionarSwitch2) {
                detalleSwitch2.push(
                  `<strong>${subvariable.nombre}:</strong> ${registro.valor}`
                )
              }
            }
          })
        })
      })
    })

    const contenido = `
      <div>
        <strong>${entidad.nombre}</strong><br/>
        Código MEFP: ${entidad.codigoMefp}<br/>
        ${seleccionarSwitch1 ? detalleSwitch1.join('<br/>') + '<br/>' : ''}
        -------------------- <br/>
        ${seleccionarSwitch2 ? detalleSwitch2.join('<br/>') + '<br/>' : ''}
      </div>
    `

    if (referenciaInformacionEmergente.current) {
      mapa.closePopup(referenciaInformacionEmergente.current)
    }

    const popup = L.popup({ closeButton: false, autoPan: false })
      .setLatLng(latlng)
      .setContent(contenido)
      .openOn(mapa)

    referenciaInformacionEmergente.current = popup
  }

  const ocultarInformacion = () => {
    const mapa = referenciaMapa.current
    if (!mapa) {
      return
    }
    if (referenciaInformacionEmergente.current) {
      mapa.closePopup(referenciaInformacionEmergente.current)
      referenciaInformacionEmergente.current = null
    }
  }

  const poligonosParaMapa = entidadesParaMostrar.map((entidad, index) => {
    const entidadId = entidad.id || `polygon-${index}`
    const detallesSeleccion = entidadSeleccionadaParaDestacar?.id === entidadId

    const switch1Seleccionado = idSeleccionadoSwitch1.includes(entidadId)
    const switch2Seleccionado = idSeleccionadoSwitch2.includes(entidadId)

    const obtenerColor = () => {
      if (detallesSeleccion) {
        return colorParaDetalles
      }
      if (switch1Seleccionado && switch2Seleccionado) {
        return colorCoincidencia
      }
      if (switch1Seleccionado) {
        return colorSwitch1
      }
      if (switch2Seleccionado) {
        return colorSwitch2
      }
      return cuandoNoResalte
    }

    const colorear = obtenerColor()

    const opacidad = (() => {
      if (detallesSeleccion) {
        return 0.1
      }
      if (switch1Seleccionado || switch2Seleccionado) {
        return 0.6
      }
      return 0.3
    })()

    return {
      id: entidadId,
      positions: (entidad.coordenadasGeograficas?.map(
        ([long, lat]) => [lat, long] as LatLngTuple
      ) || []) as LatLngExpression[],
      pathOptions: {
        color: 'gray',
        fillColor: colorear,
        fillOpacity: opacidad,
        pane: 'sombreado',
        weight: 1,
      },
      onMount: (polygon: L.Polygon) => {
        if (entidad.id) {
          referenciaPoligonos.current[entidad.id] = polygon
          polygon.on('mouseover', (e: L.LeafletMouseEvent) => {
            setMostrarInformacionDeEntidadPintada(entidad)
            setHoverLatLng(e.latlng)
          })
          polygon.on('mouseout', () => {
            setMostrarInformacionDeEntidadPintada(null)
            setHoverLatLng(null)
          })
        }
      },
    }
  })
  useEffect(() => {
    if (referenciaMapa.current) {
      const limites = referenciaMapa.current.getBounds()
      referenciaMapa.current.setMaxBounds(limites)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [referenciaMapa.current])
  useEffect(() => {
    setShowDrawer(abrirPanel)
  }, [abrirPanel])

  useEffect(() => {
    const mapa = referenciaMapa.current
    if (!mapa) {
      return
    }

    if (
      mostrarInformacionDeEntidadPintada &&
      mostrarInformacionDeEntidadPintada.id &&
      hoverLatLng
    ) {
      const switch1Selected = idSeleccionadoSwitch1.includes(
        mostrarInformacionDeEntidadPintada.id
      )
      const switch2Selected = idSeleccionadoSwitch2.includes(
        mostrarInformacionDeEntidadPintada.id
      )

      if (switch1Selected || switch2Selected) {
        const detalleSwitch1: string[] = []
        const detalleSwitch2: string[] = []

        sectorSeleccionadoObjeto?.subsectores?.forEach((subsector) => {
          subsector.variables?.forEach((variable) => {
            variable.subvariables?.forEach((subvariable) => {
              subvariable.registros?.forEach((registro) => {
                if (
                  registro.idEntidad === mostrarInformacionDeEntidadPintada.id
                ) {
                  if (switch1Selected) {
                    detalleSwitch1.push(
                      `<strong>${subvariable.nombre}:</strong> ${registro.valor}`
                    )
                  }
                  if (switch2Selected) {
                    detalleSwitch2.push(
                      `<strong>${subvariable.nombre}:</strong> ${registro.valor}`
                    )
                  }
                }
              })
            })
          })
        })

        const contenido = `
          <div>
            <strong>${mostrarInformacionDeEntidadPintada.nombre}</strong><br/>
            Código MEFP: ${mostrarInformacionDeEntidadPintada.codigoMefp}<br/>
            ${switch1Selected ? detalleSwitch1.join('<br/>') + '<br/>' : ''}
            -------------------- <br/>
            ${switch2Selected ? detalleSwitch2.join('<br/>') + '<br/>' : ''}
          </div>
        `

        if (referenciaInformacionEmergente.current) {
          referenciaInformacionEmergente.current.setContent(contenido)
          referenciaInformacionEmergente.current.setLatLng(hoverLatLng)
        } else {
          const popup = L.popup({ closeButton: false, autoPan: false })
            .setLatLng(hoverLatLng)
            .setContent(contenido)
            .openOn(mapa)
          referenciaInformacionEmergente.current = popup
        }
      } else {
        ocultarInformacion()
      }
    } else {
      ocultarInformacion()
    }
  }, [
    idSeleccionadoSwitch1,
    idSeleccionadoSwitch2,
    mostrarInformacionDeEntidadPintada,
    hoverLatLng,
    sectorSeleccionadoObjeto,
  ])

  return (
    <Box
      sx={{
        display: 'flex',
        width: '100%',
        height: '80vh',
        position: 'relative',
        p: 0.5,
        overflowY: 'hidden',
      }}
    >
      <Grid container spacing={0} sx={{ height: '100%', width: '100%' }}>
        <Grid
          item
          xs={showDrawer ? 8 : 12}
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
              id="mapa-georeferencia"
              mapRef={referenciaMapa}
              centro={centroMapa}
              zoom={zoomInicial}
              minZoom={zoomMinimo}
              maxZoom={zoomMaximo}
              poligonoDatos={poligonosParaMapa}
              scrollWheelZoom={false}
            />
          )}
        </Grid>

        {showDrawer && (
          <Grid item xs={4} sx={{ height: '100%', overflow: 'auto' }}>
            <PaperGeoreferenciaDeVariables
              mostrar={showDrawer}
              sector={sectorSeleccionadoObjeto}
              entidadSwitch1={manejarEntidaesMarcadasSwitch1}
              entidadSwitch2={manejarEntidaesMarcadasSwitch2}
            />
          </Grid>
        )}
      </Grid>
    </Box>
  )
}

const ComponenteMapaDinamico = dynamic(
  () => Promise.resolve(MapaGeoreferenciaDeVariables),
  { ssr: false }
)

export default ComponenteMapaDinamico
