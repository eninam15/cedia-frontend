import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import 'leaflet/dist/leaflet.css'
import {
  Box,
  Button,
  ButtonGroup,
  Grid,
  Paper,
  SelectChangeEvent,
  Typography,
} from '@mui/material'
import { delay } from '../common/utils'
import { Servicios } from '../common/services'
import { Constantes } from '../config'
import {
  EntidadCoordenadasType,
  mapaGobiernoAutonomoType,
  NivelGobiernoAutonomoData,
  NivelType,
} from '../modules/admin/entidades/types/entidadesCRUDTypes'
import Mapa from '../common/components/ui/mapas/Mapa'
import { FormInputDropdown } from '../common/components/ui/form'
import { useForm } from 'react-hook-form'
import L from 'leaflet'

const ComponenteMapa = () => {
  const [mapaData, setMapaData] = useState<mapaGobiernoAutonomoType>()
  const [errorData, setErrorData] = useState<any>()
  const [loading, setLoading] = useState<boolean>(true)
  const [entidades, setEntidades] = useState<EntidadCoordenadasType[]>([])
  const [nivelesData, setNivelesData] = useState<NivelType[]>([])
  const referenciaMapa = useRef<L.Map | null>(null)
  const referenciaPoligonos = useRef<{ [key: string]: L.Polygon }>({})
  //------
  const referenciaPopup = useRef<L.Popup | null>(null)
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
      Object.entries(referenciaPoligonos.current).forEach(([id, poly]) => {
        poly.setStyle({
          color: 'gray',
          fillColor: '#50c0b2',
          fillOpacity: 0.5,
        })
      })
      poligono.setStyle({
        color: 'black',
        fillColor: '#f7931e',
        weight: 4,
        fillOpacity: 0.9,
      })
      poligono.bringToFront()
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

  const poligonosParaMapa = entidades.map((entidad, index) => ({
    id: entidad.id || `polygon-${index}`,
    positions: transformarCoordenadas(entidad.coordenadasGeograficas),
    pathOptions: {
      color: 'black',
      fillColor: '#50c0b2',
      fillOpacity: 0.8,
      pane: 'sombreado',
    },
    onMount: (polygon: L.Polygon) => {
      if (entidad.id) {
        referenciaPoligonos.current[entidad.id] = polygon
      }
    },
  }))

  const mostrarDatosGeneralesEnMapa = () => {
    const mapa = referenciaMapa.current
    if (!mapa) return

    const entidad = entidades.find((e) => e.nombre === entidadSeleccionada)
    if (!entidad) return

    const poligono = referenciaPoligonos.current[entidad.id]
    if (!poligono) return

    const bounds = poligono.getBounds()
    const centro = bounds.getCenter()

    const contenido = `
      <div>
        <strong>${entidad.nombre}</strong><br/>
        Código MEFP: ${entidad.codigoMefp}<br/>
      </div>
    `

    // Eliminar popup anterior si existe
    if (referenciaPopup.current) {
      mapa.removeLayer(referenciaPopup.current)
    }

    const popup = L.popup().setLatLng(centro).setContent(contenido).openOn(mapa)

    referenciaPopup.current = popup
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
        <Grid item xs={12} sm={12} md={4}>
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
        <Grid item xs={12} sm={12} md={4}>
          <Button onClick={resetearVistaMapa}>Vista Inicial</Button>
          <Button
            onClick={mostrarDatosGeneralesEnMapa}
            disabled={!entidadSeleccionada}
          >
            Mostrar Datos Generales
          </Button>
          <Paper aria-label="dasdfsfsafsa">
            <Typography bgcolor={'#32867c'}>Datos Generales</Typography>
            <Typography></Typography>
          </Paper>
        </Grid>
      </Grid>
      <Mapa
        height={estiloMapa.height}
        width={estiloMapa.width}
        id={'mapa-entidades'}
        error={errorData}
        cargando={loading}
        mapRef={referenciaMapa}
        centro={centroMapa}
        zoom={zoomInicial}
        maxZoom={zoomMaximo}
        minZoom={zoomMinimo}
        poligonoDatos={poligonosParaMapa}
      ></Mapa>
    </Box>
  )
}

const ComponenteMapaDinamico = dynamic(() => Promise.resolve(ComponenteMapa), {
  ssr: false,
})

export default ComponenteMapaDinamico
