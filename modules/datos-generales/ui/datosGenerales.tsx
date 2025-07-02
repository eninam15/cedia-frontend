import { useEffect, useState } from 'react'
import { Servicios } from '../../../common/services'
import { Constantes } from '../../../config'
import { PeticionNivelType } from '../types/sectorTypes'
import { imprimir } from '../../../common/utils/imprimir'
import { delay, InterpreteMensajes } from '../../../common/utils'
import { useAlerts } from '../../../common/hooks'
import {
  EntidadCoordenadasType,
  mapaGobiernoAutonomoType,
} from '../../admin/entidades/types/entidadesCRUDTypes'

import FiltroDatosGenerales from './filtroDatosGenerales'

import { PoligonoData } from '../../../common/components/ui/mapas/Mapa'
import { LatLngExpression, LatLngTuple } from 'leaflet'
import dynamic from 'next/dynamic'

const DatosGenerales = () => {
  const MapaDatosGenerales = dynamic(
    () => import('./mapas/mapaDatosGenerales'),
    {
      ssr: false,
    }
  )

  const [mapaDataCompleta, setMapaDataCompleta] = useState<
    mapaGobiernoAutonomoType | undefined
  >()
  const [errorData, setErrorData] = useState<unknown | null>(null)
  const [nivelGobiernoSeleccionado, setNivelGobiernoSeleccionado] = useState<
    string | null
  >(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [nivelesParaFiltro, setNivelesParaFiltro] = useState<
    PeticionNivelType | undefined
  >()
  const [todasLasEntidades, setTodasLasEntidades] = useState<
    EntidadCoordenadasType[]
  >([])
  const [entidadSeleccionadaPorFiltro, setEntidadSeleccionadaPorFiltro] =
    useState<EntidadCoordenadasType | null>(null)
  const [poligonosParaMapa, setPoligonosParaMapa] = useState<PoligonoData[]>([])
  const [mostrarMapPanel, setMostrarMapPanel] = useState<boolean>(false)
  const [entidadSeleccionadaPorMapa, setEntidadSeleccionadaPorMapa] =
    useState<EntidadCoordenadasType | null>(null)

  const { Alerta } = useAlerts()

  const cargarTodosLosDatosGeograficos = async (): Promise<void> => {
    setLoading(true)
    try {
      await delay(1000)
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/entidad2/niveles`,
      })
      const datosMapa: mapaGobiernoAutonomoType = respuesta.datos
      setMapaDataCompleta(datosMapa)
      setNivelesParaFiltro(datosMapa)
      setErrorData(null)
    } catch (e: unknown) {
      imprimir('Error al cargar todos los datos geográficos', e)
      setErrorData(e)
      Alerta({ mensaje: InterpreteMensajes(e), variant: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const manejarSeleccionEntidadDesdeFiltro = (
    id: string,
    codigoNivel: string
  ): void => {
    const entidadesNivel = mapaDataCompleta?.[codigoNivel]?.entidades ?? []
    const entidad = entidadesNivel.find((e) => e.codigoMefp === id)
    if (entidad) {
      setEntidadSeleccionadaPorFiltro(entidad)
      setTodasLasEntidades(entidadesNivel)
      setMostrarMapPanel(true)
      Alerta({
        mensaje: `Entidad ${entidad.nombre} del nivel ${codigoNivel} seleccionada.`,
        variant: 'success',
      })
    }
  }

  const resetearSeleccionEntidad = (): void => {
    setEntidadSeleccionadaPorFiltro(null)
  }

  const accionarPanelDeMapa = (): void => {
    setMostrarMapPanel((prev) => !prev)
  }

  const manejarReseteoDeFiltros = (): void => {
    setMostrarMapPanel(false)
  }

  const manejarSeleccionEntidadDesdeMapa = (
    entidad: EntidadCoordenadasType
  ): void => {
    setEntidadSeleccionadaPorMapa(entidad)
    setEntidadSeleccionadaPorFiltro(entidad)
    setMostrarMapPanel(true)
    Alerta({
      mensaje: `Gobierno Autónomo de ${entidad.nombre} seleccionado.`,
      variant: 'info',
    })
  }

  useEffect(() => {
    cargarTodosLosDatosGeograficos()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    setEntidadSeleccionadaPorFiltro(null)
  }, [nivelGobiernoSeleccionado])

  useEffect(() => {
    if (!nivelGobiernoSeleccionado || !mapaDataCompleta) {
      setTodasLasEntidades([])
      setPoligonosParaMapa([])
      return
    }

    const entidadesNivel =
      mapaDataCompleta[
        nivelGobiernoSeleccionado as keyof mapaGobiernoAutonomoType
      ]?.entidades ?? []

    if (entidadesNivel.length === 0) {
      setTodasLasEntidades([])
      setPoligonosParaMapa([])
      return
    }

    setTodasLasEntidades(entidadesNivel)

    const poligonos: PoligonoData[] = entidadesNivel.map((entidad) => {
      const transformarPosiciones: LatLngExpression[] =
        entidad.coordenadasGeograficas.map(
          ([long, lat]) => [lat, long] as LatLngTuple
        )
      return {
        id: entidad.id,
        positions: transformarPosiciones,
        pathOptions: {
          color: 'gray',
          fillColor: '#50c0b2',
          fillOpacity: 0.1,
          weight: 1,
        },
      }
    })
    setPoligonosParaMapa(poligonos)
  }, [nivelGobiernoSeleccionado, mapaDataCompleta])

  return (
    <>
      {nivelesParaFiltro && (
        <FiltroDatosGenerales
          nivelesDisponibles={nivelesParaFiltro}
          accionCorrecta={manejarSeleccionEntidadDesdeFiltro}
          onNivelSeleccionado={setNivelGobiernoSeleccionado}
          onLImpiarFiltros={manejarReseteoDeFiltros}
        />
      )}
      <MapaDatosGenerales
        enDobleClickAlPoligono={manejarSeleccionEntidadDesdeMapa}
        entidadesParaMostrar={todasLasEntidades}
        entidadSeleccionadaParaDestacar={entidadSeleccionadaPorFiltro}
        recuperarDatos={loading}
        reseteoVISta={resetearSeleccionEntidad}
        abrirPanel={mostrarMapPanel}
        accionarPanel={accionarPanelDeMapa}
        nivelGobierno={nivelGobiernoSeleccionado || 'GAD'}
      />
    </>
  )
}

export default DatosGenerales
