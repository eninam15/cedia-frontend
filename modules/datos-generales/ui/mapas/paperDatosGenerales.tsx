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
interface itemEnSeccion {
  icono: string
  titulo: string
  contenido: string
  organizacionPolitica?: string
  votacion?: string | number
}

interface seccion {
  titulo: string
  items: itemEnSeccion[]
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
  const valorCadenas = (valor: string | number | null | undefined): string => {
    if (valor === null) {
      return 'No Disponible'
    }
    if (valor === undefined) {
      return 'No Disponible'
    }
    return String(valor)
  }

  const valorPorcentaje = (
    valor: string | number | null | undefined
  ): string => {
    if (valor === null || valor === undefined) {
      return 'No Disponible'
    }
    const porcentaje = typeof valor === 'string' ? parseFloat(valor) : valor

    if (isNaN(porcentaje)) {
      return 'No Disponible'
    }
    const numero = porcentaje.toLocaleString('es-BO', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
    return `${numero} %`
  }

  const valorFormatoLatino = (
    valor: string | number | null | undefined
  ): string => {
    if (valor === null) {
      return 'No Disponible'
    }
    if (valor === undefined) {
      return 'No Disponible'
    }
    const numero = Number(valor)
    if (isNaN(numero)) {
      return String(valor)
    }
    return new Intl.NumberFormat('es-BO', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numero)
  }

  const valorHabitantes = (
    valor: string | number | null | undefined
  ): string => {
    if (valor === null) {
      return 'No Disponible'
    }
    if (valor === undefined) {
      return 'No Disponible'
    }
    const habitantes = Number(valor)
    if (isNaN(habitantes)) {
      return String(habitantes)
    }
    const personas = habitantes.toLocaleString(`es-BO`)
    return `${personas} habitantes`
  }

  const agruparAutoridades = (
    autoridades: AutoridadType[] | undefined
  ): seccion[] => {
    const grupo =
      autoridades?.reduce((acc: seccion[], item: AutoridadType) => {
        const tipo = valorCadenas(
          item.tipo === 'OTRO' ? 'GOBIERNO GAIOC' : item.tipo
        )
        const cargo = valorCadenas(item.cargo)
        const sexo = item.sexo
        const icono = sexo === 'MUJER' ? 'woman' : 'man'
        const nombreAutoridad = valorCadenas(item.nombre)
        const organizacionPolitica = item.organizacionPolitica
        const votacion = valorPorcentaje(item.votacion)

        if (nombreAutoridad !== 'No Disponible') {
          const seccion = acc.find((sec) => sec.titulo === tipo)
          if (seccion) {
            seccion.items.push({
              icono: icono,
              titulo: cargo,
              contenido: nombreAutoridad,
              organizacionPolitica: organizacionPolitica,
              votacion: votacion,
            })
          } else {
            acc.push({
              titulo: tipo,
              items: [
                {
                  icono: icono,
                  titulo: cargo,
                  contenido: nombreAutoridad,
                  organizacionPolitica: organizacionPolitica,
                  votacion: votacion,
                },
              ],
            })
          }
        }
        return acc
      }, []) || []

    return grupo.filter((seccio) => seccio.items.length > 0)
  }

  const agruparDatosEntidadGenerales = (
    datosGenerales: DatoEntidadGeneralType[] | undefined
  ): seccion[] => {
    const grupo =
      datosGenerales?.reduce((acc: seccion[], item: DatoEntidadGeneralType) => {
        const tipo = valorCadenas(item.datoGeneral?.tipo ?? 'Datos Generales')
        const nombre = valorCadenas(item.datoGeneral?.nombre)
        const valor = isNaN(Number(item.valor))
          ? valorCadenas(item.valor)
          : valorFormatoLatino(item.valor)
        if (valor !== 'No Disponible') {
          const seccion = acc.find((seccio) => seccio.titulo === tipo)
          if (seccion) {
            seccion.items.push({
              icono: 'dataset',
              titulo: nombre,
              contenido: valor,
            })
          } else {
            acc.push({
              titulo: tipo,
              items: [
                {
                  icono: 'dataset',
                  titulo: nombre,
                  contenido: valor,
                },
              ],
            })
          }
        }
        return acc
      }, []) || []

    return grupo.filter((section) => section.items.length > 0)
  }

  const datosEntidadItems = [
    {
      icono: 'home',
      titulo: 'Gobierno Autónomo',
      contenido: entidadSeleccionadaParaDestacar?.nombre || 'No Disponible',
    },
    {
      icono: 'account_balance',
      titulo: 'Organización Política',
      contenido:
        valorCadenas(datosGenerales?.autoridad[0]?.organizacionPolitica) ||
        'No Disponible',
    },
    {
      icono: 'hail',
      titulo: 'Nombre Autoridad',
      contenido:
        valorCadenas(datosGenerales?.autoridad[0]?.nombre) || 'No Disponible',
    },
    {
      icono: 'how_to_vote',
      titulo: 'Votación (%)',
      contenido:
        valorPorcentaje(datosGenerales?.autoridad[0]?.votacion) ||
        'No Disponible',
    },
    {
      icono: 'groups_3',
      titulo: 'Censo - 2012',
      contenido:
        valorHabitantes(datosGenerales?.poblacionAnterior) || 'No Disponible',
    },
    {
      icono: 'people_alt',
      titulo: 'Censo - 2024',
      contenido:
        valorHabitantes(datosGenerales?.poblacionActual) || 'No Disponible',
    },
    {
      icono: 'percent',
      titulo: 'Variación 2012-2024 (%)',
      contenido:
        valorPorcentaje(datosGenerales?.progresionPoblacional) ||
        'No Disponible',
    },
    ...(nivelGobierno === 'GAM'
      ? [
          {
            icono: 'category',
            titulo: 'Categoría Poblacional',
            contenido:
              valorCadenas(datosGenerales?.poblacionActual) || 'No Disponible',
          },
        ]
      : []),
  ].filter((item) => item.contenido !== 'No Disponible')

  const secciones = [
    ...(datosEntidadItems.length > 0
      ? [{ titulo: 'Detalles de la entidad', items: datosEntidadItems }]
      : []),

    ...agruparDatosEntidadGenerales(datosGenerales?.datosEntidadGeneral),
    ...agruparAutoridades(datosGenerales?.autoridad),
  ].filter((seccion) => seccion.items.length > 0)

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
        height: '72vh',
        marginLeft: '2%',
      }}
    >
      <Box
        sx={{
          bgcolor: '#f7931e',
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
          color="error"
          titulo="Imprimir Datos Generales"
          icono="print"
          accion={onResetView}
          name="Imprimir Datos Generales"
          id="imprimir-datos-generales"
        />
        <IconoTooltip
          color="action"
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
