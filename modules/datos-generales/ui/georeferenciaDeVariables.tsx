import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import {
  EntidadCoordenadasType,
  mapaGobiernoAutonomoType,
} from '../../admin/entidades/types/entidadesCRUDTypes'
import { delay, InterpreteMensajes } from '../../../common/utils'
import { Constantes } from '../../../config'
import { Servicios } from '../../../common/services'
import { imprimir } from '../../../common/utils/imprimir'
import { useAlerts } from '../../../common/hooks'
import { SectorMapaType } from '../types/sectorTypes'
import FiltroGeoreferenciaDeVariables from './filtros/filtroGeoreferenciaDeVariables'
import { Grid } from '@mui/material'

const MapaGeoreferenciaDeVariables = dynamic(
  () => import('./mapas/mapaGeoreferenciaDeVariables'),
  { ssr: false }
)

const GeoreferenciaDeVariables = () => {
  const [mapaDataCompleta, setMapaDataCompleta] =
    useState<mapaGobiernoAutonomoType>()
  const [nivelGobiernoSeleccionado, setNivelGobiernoSeleccionado] = useState<
    string | null
  >(null)
  const [todasLasEntidades, setTodasLasEntidades] = useState<
    EntidadCoordenadasType[]
  >([])
  const [entidadSeleccionadaPorFiltro, setEntidadSeleccionadaPorFiltro] =
    useState<EntidadCoordenadasType | null>(null)
  const [sectorSeleccionadoPorFiltro, setSectorSeleccionadoPorFiltro] =
    useState<string | null>(null)
  const [sectoresDisponibles, setSectoresDisponibles] = useState<
    SectorMapaType[]
  >([])
  const [loading, setLoading] = useState<boolean>(true)
  const [mostrarMapPanel, setMostrarMapPanel] = useState<boolean>(false)
  const { Alerta } = useAlerts()

  const cargarTodosLosDatosGeograficos = async () => {
    setLoading(true)
    try {
      await delay(1000)
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/entidad2/niveles`,
      })
      setMapaDataCompleta(respuesta.datos)
    } catch (error) {
      imprimir('Error al cargar todos los datos geográficos', error)
      Alerta({ mensaje: InterpreteMensajes(error), variant: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const cargarSectores = async () => {
    try {
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/sector2/subsectores-variables-subvariable-registro`,
      })
      setSectoresDisponibles(respuesta.datos || [])
    } catch (error) {
      imprimir('Error al cargar los sectores', error)
      Alerta({ mensaje: InterpreteMensajes(error), variant: 'error' })
    }
  }

  const manejarSeleccionDesdeFiltro = (
    idSector: string,
    idEntidad: string | null,
    codigoNivel: string
  ) => {
    setSectorSeleccionadoPorFiltro(idSector)
    setNivelGobiernoSeleccionado(codigoNivel)
    setEntidadSeleccionadaPorFiltro(null)
    setMostrarMapPanel(!!idSector && !!codigoNivel)
  }

  const limpiarFiltros = () => {
    setMostrarMapPanel(false)
    setEntidadSeleccionadaPorFiltro(null)
    setSectorSeleccionadoPorFiltro(null)
    setNivelGobiernoSeleccionado(null)
    setTodasLasEntidades([])
  }

  useEffect(() => {
    cargarTodosLosDatosGeograficos()
    cargarSectores()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (mapaDataCompleta && nivelGobiernoSeleccionado) {
      const nivel = mapaDataCompleta[nivelGobiernoSeleccionado]
      const entidadesValidas = (nivel?.entidades || []).filter(
        (entidad) =>
          Array.isArray(entidad.coordenadasGeograficas) &&
          entidad.coordenadasGeograficas.length > 0
      )
      setTodasLasEntidades(entidadesValidas)
    }
  }, [mapaDataCompleta, nivelGobiernoSeleccionado])

  const sectorSeleccionadoObjeto =
    sectoresDisponibles.find(
      (sector) => sector.id === sectorSeleccionadoPorFiltro
    ) || null

  return (
    <Grid container spacing={2} sx={{ height: '80vh' }}>
      <Grid item xs={12}>
        {mapaDataCompleta && (
          <FiltroGeoreferenciaDeVariables
            nivelesDisponibles={mapaDataCompleta}
            sectoresDisponibles={sectoresDisponibles}
            accionCorrecta={manejarSeleccionDesdeFiltro}
            onLimpiarFiltros={limpiarFiltros}
          />
        )}
      </Grid>

      <Grid item xs={12}>
        <MapaGeoreferenciaDeVariables
          entidadesParaMostrar={todasLasEntidades}
          entidadSeleccionadaParaDestacar={entidadSeleccionadaPorFiltro}
          recuperarDatos={loading}
          abrirPanel={mostrarMapPanel}
          accionarPanel={() => setMostrarMapPanel((prev) => !prev)}
          nivelGobierno={nivelGobiernoSeleccionado || 'GAD'}
          sectorSeleccionado={sectorSeleccionadoPorFiltro}
          sectorSeleccionadoObjeto={sectorSeleccionadoObjeto}
        />
      </Grid>
    </Grid>
  )
}

export default GeoreferenciaDeVariables
