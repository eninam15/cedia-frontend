import { useEffect, useState } from 'react'
import {
  GraficoSeleccionado,
  PeticionNivelType,
  SectorType,
} from '../types/sectorTypes'
import { useAlerts } from '../../../common/hooks'
import { Servicios } from '../../../common/services'
import { Constantes } from '../../../config'
import { imprimir } from '../../../common/utils/imprimir'
import { InterpreteMensajes } from '../../../common/utils'
import FiltroComparativa from './filtroComparativaSector'
import { Box, Grid, Paper, Typography } from '@mui/material'
import { CustomSwitch } from '../../../common/components/ui/botones/CustomSwitch'
import VistaGraficaSelecionada from './vistaGraficaSeleccionada'
import { CustomFrame } from '../../../stories/utils/CustomFrame'
import { FullScreenLoading } from '../../../common/components/ui/progreso/FullScreenLoading'
import ListaVariablesPaper from './listaVariablesPaper'

const ComparativaGGAA = () => {
  const [datosEntidades, setDatosEntidades] = useState<PeticionNivelType>()
  const [datosSectores, setDatosSectores] = useState<SectorType[]>([])
  const [datosSectoresComparativa, setDatosSectoresComparativa] = useState<
    SectorType[]
  >([])
  const [sectorSeleccionado, setSectorSeleccionado] = useState<SectorType>()
  const [entidadSeleccionadaA, setEntidadSeleccionadaA] =
    useState<GraficoSeleccionado[]>()
  const [entidadSeleccionadaB, setEntidadSeleccionadaB] =
    useState<GraficoSeleccionado[]>()
  const [estadoGraficos, setEstadoGraficos] = useState<{
    [ket: string]: GraficoSeleccionado[]
  }>({})
  const [loading, setLoading] = useState<boolean>(true)
  const [idSectorSeleccionada, setIdSectorSeleccionada] = useState<string>('')
  const [
    identificadorEntidadSeleccionadaA,
    setIdentificadorEntidadSeleccionadaA,
  ] = useState<string>('')
  const [identificadorEntidadSeleccionadaB, setIdentidadEntidadSeleccionadaB] =
    useState<string>('')
  const [nombreEntidadSeleccionadaA, setNombreEntidadSeleccionadaA] =
    useState<string>('')
  const [nombreEntidadSeleccionadaB, setNombreEntidadSeleccionadaB] =
    useState<string>('')
  const { Alerta } = useAlerts()

  const seleccionarSector = (
    idSector: string,
    entidadA: string,
    entidadB: string
  ) => {
    if (entidadA === '' && entidadA === '' && idSector !== '') {
      setSectorSeleccionado(
        datosSectoresComparativa.find((sector) => sector.id === idSector)
      )
    } else {
      setIdentificadorEntidadSeleccionadaA(entidadA.split('-')[0])
      setIdentidadEntidadSeleccionadaB(entidadB.split('-')[0])
      setNombreEntidadSeleccionadaA(entidadA.split('-')[1])
      setNombreEntidadSeleccionadaB(entidadB.split('-')[1])
      setSectorSeleccionado(
        datosSectores.find((sector) => sector.id === idSector)
      )
    }
    console.log('...............................')
    console.log(idSector, ' % ', entidadA, ' % ', entidadB)
    console.log('...............................')
    setIdSectorSeleccionada(idSector)
  }

  const obtenerEntidadesPeticion = async () => {
    try {
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/entidad2/niveles`,
      })
      setDatosEntidades(respuesta.datos)
    } catch (e) {
      imprimir('Error al obtener entidades', e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    }
  }
  const obtenerSectoresPeticion = async () => {
    try {
      const [respuestaA, respuestaB] = await Promise.all([
        Servicios.get({
          url: `${Constantes.baseUrl}/sector2/subsectores-variables`,
        }),
        Servicios.get({
          url: `${Constantes.baseUrl}/sector2/subsectores-variables-subvariables-comparativa`,
        }),
      ])
      setDatosSectores(respuestaA.datos)
      setDatosSectoresComparativa(respuestaB.datos)
    } catch (e) {
      imprimir('Error al obtner sectores', e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    }
  }
  const obtenerDatosGraficosEntidad = async () => {
    try {
      setLoading(true)
      const [respuestaA, respuestaB] = await Promise.all([
        Servicios.get({
          url: `${Constantes.baseUrl}/sector2/${idSectorSeleccionada}/${identificadorEntidadSeleccionadaA}`,
        }),
        Servicios.get({
          url: `${Constantes.baseUrl}/sector2/${idSectorSeleccionada}/${identificadorEntidadSeleccionadaB}`,
        }),
      ])
      setEntidadSeleccionadaA(respuestaA.datos)
      setEntidadSeleccionadaB(respuestaB.datos)
      // setEntidadSeleccionadaA([...respuestaA.datos, ...respuestaB.datos])
    } catch (error) {
      imprimir('Error al obtener datos para los graficos')
      Alerta({ mensaje: InterpreteMensajes(error), variant: 'error' })
    } finally {
      setLoading(false)
    }
  }
  const graficoParaVisualizar: GraficoSeleccionado[] = Object.values(
    estadoGraficos
  ).flatMap((graficosArray) => graficosArray)

  const accionEliminar = (nombre: string) => {
    setEstadoGraficos((datosAnteriores) => {
      const { [nombre]: _, ...graficosRescatados } = datosAnteriores
      return graficosRescatados
    })
  }
  const accionAgregar = (nombre: string, codigoGrafica: string) => {
    setEstadoGraficos((datosAnteriores) => {
      const graficosParaEsteNombre = agregarGraficos(nombre, codigoGrafica)
      return {
        ...datosAnteriores,
        [nombre]: graficosParaEsteNombre,
      }
    })
  }
  const agregarGraficos = (
    nombre: string,
    codigoGrafica: string
  ): GraficoSeleccionado[] => {
    const datosA = entidadSeleccionadaA?.find(
      (valor) =>
        valor.codigoGrafica === codigoGrafica && valor.titulo === nombre
    )
    const datosB = entidadSeleccionadaB?.find(
      (valor) =>
        valor.codigoGrafica === codigoGrafica && valor.titulo === nombre
    )
    const conjuntoDeGraficos = [
      {
        codigoGrafica: codigoGrafica,
        titulo: nombreEntidadSeleccionadaA,
        subTitulo: datosA ? datosA.subTitulo : 'graficoA',
        datos: datosA ? datosA.datos : [],
      },
      {
        codigoGrafica: codigoGrafica,
        titulo: nombreEntidadSeleccionadaB,
        subTitulo: datosB ? datosB.subTitulo : 'graficoB',
        datos: datosB ? datosB.datos : [],
      },
    ]
    return conjuntoDeGraficos
  }

  useEffect(() => {
    obtenerEntidadesPeticion().then(() => obtenerSectoresPeticion())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    setEstadoGraficos({})
    if (sectorSeleccionado) {
      obtenerDatosGraficosEntidad()
      setEntidadSeleccionadaA([])
      setEntidadSeleccionadaB([])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectorSeleccionado])

  return (
    <>
      {loading && (
        <CustomFrame color="white" height="100%">
          <FullScreenLoading />
        </CustomFrame>
      )}
      {datosEntidades && (
        <FiltroComparativa
          nivelesDisponibles={datosEntidades}
          sectoresDisponibles={datosSectores}
          sectoresComparativaDisponibles={datosSectoresComparativa}
          accionCorrecta={seleccionarSector}
        />
      )}
      {sectorSeleccionado && (
        <Grid container justifyContent="space-around" spacing={3}>
          <Grid item md={3} xs={12}>
            <ListaVariablesPaper
              limite={2}
              subsectores={
                sectorSeleccionado?.subsectores
                  ? sectorSeleccionado?.subsectores
                  : []
              }
              entidadSeleccionadaA={{
                nombre: nombreEntidadSeleccionadaA,
                datos: entidadSeleccionadaA ? entidadSeleccionadaA : [],
              }}
              entidadSeleccionadaB={{
                nombre: nombreEntidadSeleccionadaB,
                datos: entidadSeleccionadaB ? entidadSeleccionadaB : [],
              }}
              eleccionCorrecta={accionAgregar}
              eliminarEleccion={accionEliminar}
            />
          </Grid>
          <Grid item md={9} xs={12}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexWrap: 'wrap',
                alignContent: 'flex-start',
              }}
            >
              {graficoParaVisualizar.map((grafico) => (
                <Box
                  key={`${grafico.codigoGrafica}-${grafico.titulo}-${grafico.subTitulo}`}
                  sx={{
                    width: { md: '50%', xs: '100%' },
                    height: 'auto',
                    padding: '10px',
                  }}
                >
                  <VistaGraficaSelecionada
                    // El `id` para ECharts también debería ser único y estable.
                    id={`${grafico.codigoGrafica}-${grafico.titulo}-${grafico.subTitulo}-comparativa`}
                    codigoGrafica={grafico.codigoGrafica}
                    titulo={grafico.titulo}
                    subTitulo={grafico.subTitulo}
                    datos={grafico.datos}
                  />
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      )}
    </>
  )
}

export default ComparativaGGAA
