import React from 'react'
import { Box, Paper, Typography, CircularProgress } from '@mui/material'
import { IconoTooltip } from '../../../../common/components/ui'
import {
  AutoridadType,
  DatoEntidadGeneralType,
  DatosGeneralesType,
  EntidadCoordenadasType,
} from '../../../admin/entidades/types/entidadesCRUDTypes'
import DataSection from '../../../../common/components/ui/paper/Paper'

interface PaperDatosGeneralesProps {
  entidadSeleccionadaParaDestacar: EntidadCoordenadasType | null
  datosGenerales: DatosGeneralesType | null
  cargandoDatos: boolean
  openPanel: boolean
  onTogglePanel: () => void
  onResetView: () => void
  nivelGobierno?: string
}

const PaperDatosGenerales: React.FC<PaperDatosGeneralesProps> = ({
  entidadSeleccionadaParaDestacar,
  datosGenerales,
  cargandoDatos,
  openPanel,
  onTogglePanel,
  onResetView,
  nivelGobierno,
}) => {
  const formateandoValor = (
    value: string | number | null | undefined
  ): string => {
    if (value === null) return 'No Disponible'
    if (value === undefined) return 'No Disponible'
    return String(value)
  }

  const formateandoPorcentaje = (
    value: string | number | null | undefined
  ): string => {
    if (value === null || value === undefined) {
      return 'No Disponible'
    }
    const valor = typeof value === 'string' ? parseFloat(value) : value

    if (isNaN(valor)) {
      return 'No Disponible'
    }
    const numero = valor.toLocaleString('es-BO', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })

    return `${numero} %`
  }

  const formatearNumeroLatino = (
    value: string | number | null | undefined
  ): string => {
    if (value === null) return 'No Disponible'
    if (value === undefined) return 'No Disponible'

    const numero = Number(value)
    if (isNaN(numero)) return String(value)

    return new Intl.NumberFormat('es-BO', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numero)
  }

  interface itemEnSeccion {
    icono: string
    titulo: string
    contenido: string
  }

  interface seccion {
    titulo: string
    items: itemEnSeccion[]
  }

  const agruparAutoridades = (
    autoridades: AutoridadType[] | undefined
  ): seccion[] => {
    return (
      autoridades?.reduce((acc: seccion[], item: AutoridadType) => {
        const cargo = formateandoValor(item.cargo)
        const genero = item.genero
        const icono = genero === 'Femenino' ? 'woman' : 'man'

        const seccion = acc.find((sec) => sec.titulo === cargo)

        const nombreAutoridad =
          formateandoValor(item.nombre) || 'No Seleccionado'

        if (seccion) {
          seccion.items.push({
            icono: icono,
            titulo: cargo,
            contenido: nombreAutoridad,
          })
        } else {
          acc.push({
            titulo: cargo,
            items: [
              {
                icono: icono,
                titulo: cargo,
                contenido: nombreAutoridad,
              },
            ],
          })
        }
        return acc
      }, []) || []
    )
  }

  const agruparDatosEntidadGenerales = (
    datosGenerales: DatoEntidadGeneralType[] | undefined
  ): seccion[] => {
    return (
      datosGenerales?.reduce((acc: seccion[], item: DatoEntidadGeneralType) => {
        const tipo = formateandoValor(item.datogeneral?.tipo)
        const nombre = formateandoValor(item.datogeneral?.nombre)

        const valor = isNaN(Number(item.valor))
          ? formateandoValor(item.valor)
          : formatearNumeroLatino(item.valor)

        const seccion = acc.find((sec) => sec.titulo === tipo)

        if (seccion) {
          seccion.items.push({
            icono: 'dataset',
            titulo: nombre,
            contenido: valor || 'No Seleccionado',
          })
        } else {
          acc.push({
            titulo: tipo,
            items: [
              {
                icono: 'dataset',
                titulo: nombre,
                contenido: valor || 'No Seleccionado',
              },
            ],
          })
        }
        return acc
      }, []) || []
    )
  }

  const secciones = [
    {
      titulo: 'Datos de la Entidad',
      items: [
        {
          icono: 'home',
          titulo: 'Gobierno Autónomo',
          contenido:
            entidadSeleccionadaParaDestacar?.nombre || 'No seleccionado',
        },
        {
          icono: 'account_balance',
          titulo: 'Organización Política',
          contenido:
            formateandoValor(
              datosGenerales?.autoridad[0]?.organizacionPolitica
            ) || 'No disponible',
        },
        {
          icono: 'hail',
          titulo: 'Nombre Autoridad',
          contenido:
            formateandoValor(datosGenerales?.autoridad[0]?.nombre) ||
            'No disponible',
        },
        {
          icono: 'how_to_vote',
          titulo: 'Votación (%)',
          contenido:
            formateandoPorcentaje(datosGenerales?.autoridad[0]?.votacion) ||
            'No disponible',
        },

        {
          icono: 'groups_3',
          titulo: 'Censo - 2012',
          contenido:
            formatearNumeroLatino(datosGenerales?.poblacionAnterior) ||
            'No disponible',
        },
        {
          icono: 'people_alt',
          titulo: 'Censo - 2024',
          contenido:
            formatearNumeroLatino(datosGenerales?.poblacionActual) ||
            'No disponible',
        },
        {
          icono: 'percent',
          titulo: 'Variación 2012-2024 (%)',
          contenido:
            formateandoPorcentaje(datosGenerales?.progresionPoblacional) ||
            'No disponible',
        },
        ...(nivelGobierno === 'GAM'
          ? [
              {
                icono: 'category',
                titulo: 'Categoría Poblacional',
                contenido:
                  formateandoValor(datosGenerales?.poblacionActual) ||
                  'No disponible',
              },
            ]
          : []),
      ],
    },

    ...agruparDatosEntidadGenerales(datosGenerales?.datosEntidadGeneral || []),
    ...agruparAutoridades(datosGenerales?.autoridad || []),
  ]

  return (
    <Paper
      sx={{
        p: 0,
        bgcolor: 'background.paper',
        boxShadow: 3,
        width: '98%',
        borderRadius: 5,
        overflow: 'auto',
        display: 'flex',
        flexDirection: 'column',
        height: '70vh',
        marginLeft: '2%',
      }}
    >
      <Box
        sx={{
          bgcolor: '#32867c',
          color: 'white',
          p: 1.5,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant="h6" component="div">
          DATOS GENERALES
        </Typography>
        <IconoTooltip
          color="warning"
          titulo="Imprimir Datos Generales"
          icono="print"
          accion={onResetView}
          name="Imprimir Datos Generales"
          id="imprimir-datos-generales"
        />
        <IconoTooltip
          color="warning"
          titulo={
            openPanel ? 'Ocultar Datos Generales' : 'Mostrar Datos Generales'
          }
          icono={openPanel ? 'visibility_off' : 'visibility'}
          accion={onTogglePanel}
          name="Mostrar Datos"
          id="toggle-data-panel"
        />
        <IconoTooltip
          color="warning"
          titulo="Ver Mapa Completo"
          icono="travel_explore"
          accion={onResetView}
          name="Mostrar Información"
          id="reset-map-view"
        />
      </Box>

      <Box
        p={2}
        sx={{
          overflowY: 'auto',
          flexGrow: 1,
        }}
      >
        {cargandoDatos && (
          <Box display="flex" justifyContent="center" my={4}>
            <CircularProgress />
          </Box>
        )}

        {!cargandoDatos && (
          <>
            {secciones.map((seccion, index) => (
              <DataSection
                key={index}
                titulo={seccion.titulo}
                items={seccion.items}
              />
            ))}
          </>
        )}
      </Box>
    </Paper>
  )
}

export default PaperDatosGenerales
