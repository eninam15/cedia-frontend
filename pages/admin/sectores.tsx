import { NextPage } from 'next'
import { ReactNode, useEffect, useState } from 'react'
import { useAlerts, useSession } from '../../common/hooks'
import { CriterioOrdenType } from '../../common/components/ui/datatable/ordenTypes'
import { Box, Button, Chip, Stack, Typography, useTheme } from '@mui/material'
import CustomMensajeEstado from '../../common/components/ui/estados/CustomMensajeEstado'
import { CustomSwitch } from '../../common/components/ui/botones/CustomSwitch'
import { imprimir } from '../../common/utils/imprimir'
import {
  AlertDialog,
  CustomDataTable,
  CustomDialog,
  Icono,
  IconoTooltip,
} from '../../common/components/ui'
import { Constantes, EstadoSector } from '../../config'
import {
  delay,
  InterpreteMensajes,
  siteName,
  titleCase,
} from '../../common/utils'
import { IconoBoton } from '../../common/components/ui/botones/IconoBoton'
import { LayoutUser } from '../../common/components/layouts'
import { Paginacion } from '../../common/components/ui/datatable/Paginacion'
import {
  vistaType,
  SectorCRUDType,
} from '../../modules/admin/sectores/types/sectorCRUDTypes'
import { ModalSector } from '../../modules/admin/sectores/ui/ModalSector'
import { CustomToggleButton } from '../../common/components/ui/botones/CustomToogleButton'
import { FiltroSectores } from '../../modules/admin/sectores/ui/FiltroSectores'
import { ordenFiltrado } from '../../common/components/ui/datatable/utils'
import { useAuth } from '../../context/auth'
import { CasbinTypes } from '../../common/types'
import { useRouter } from 'next/router'

const Sectores: NextPage = () => {
  const [sectoresData, setSectoresData] = useState<SectorCRUDType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const { Alerta } = useAlerts()
  const theme = useTheme()
  const router = useRouter()
  const [errorData, setErrorData] = useState<any>()
  const [modalSector, setModalSector] = useState<boolean>(false)
  const [mostrarAlertaEstadoSector, setMostrarAlertaEstadoSector] =
    useState<boolean>(false)
  const [filtroSector, setFiltroSector] = useState<string>('')
  const [mostrarFiltroSectores, setMostrarFiltroSectores] =
    useState<boolean>(false)
  const [sectorEdicion, setSectorEdicion] = useState<
    SectorCRUDType | undefined | null
  >()
  const [limite, setLimite] = useState<number>(10)
  const [pagina, setPagina] = useState<number>(1)
  const [total, setTotal] = useState<number>(0)
  const { sesionPeticion } = useSession()
  const [vistasData, setVistasData] = useState<vistaType[]>([])
  const { estaAutenticado, permisoUsuario } = useAuth()
  const [permisos, setPermisos] = useState<CasbinTypes>({
    read: false,
    create: false,
    update: false,
    delete: false,
  })
  const [ordenCriterios, setOrdenCriterios] = useState<
    Array<CriterioOrdenType>
  >([
    { campo: 'nombre', nombre: 'Nombre', ordenar: true },
    { campo: 'colorPrimario', nombre: 'Color Primario' },
    { campo: 'colorSecundario', nombre: 'Color Secundario' },
    { campo: 'colorTerciario', nombre: 'Color Terciario' },
    { campo: 'subsectores', nombre: 'Subsectores' },
    { campo: 'estado', nombre: 'Estado', ordenar: true },
    { campo: 'acciones', nombre: 'Acciones' },
  ])

  const contenidoTabla: Array<Array<ReactNode>> = sectoresData.map(
    (sectorData, indexSector) => [
      <Typography
        key={`${sectorData.id}-${indexSector}-nombre`}
        variant="body2"
      >
        {sectorData.nombre}
      </Typography>,
      <Box
        key={`${sectorData.id}-${indexSector}-colorPrimario`}
        sx={{
          display: 'flex',
          width: 90,
          height: 30,
          backgroundColor: sectorData.colorPrimario,
          textTransform: 'uppercase',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '25px',
          cursor: 'pointer',
          '&:hover': {
            backgroundColor: `${theme.palette.background.paper}`,
          },
        }}
      >
        <Typography
          // TODO: Mejorar paleta de colores
          color={`${theme.palette.primary}`}
          sx={{
            opacity: 0,
            '&:hover': {
              opacity: 1,
            },
            padding: 2,
          }}
        >
          {sectorData.colorPrimario}
        </Typography>
      </Box>,
      <Box
        key={`${sectorData.id}-${indexSector}-colorSecundario`}
        sx={{
          display: 'flex',
          width: 90,
          height: 30,
          backgroundColor: sectorData.colorSecundario,
          textTransform: 'uppercase',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '25px',
          cursor: 'pointer',
          '&:hover': {
            backgroundColor: `${theme.palette.background.paper}`,
          },
        }}
      >
        <Typography
          color={`${theme.palette.primary}`}
          sx={{
            opacity: 0,
            '&:hover': {
              opacity: 1,
            },
            padding: 2,
          }}
        >
          {sectorData.colorSecundario}
        </Typography>
      </Box>,
      <Box
        key={`${sectorData.id}-${indexSector}-colorTerciario`}
        sx={{
          display: 'flex',
          width: 90,
          height: 30,
          backgroundColor: sectorData.colorTerciario,
          textTransform: 'uppercase',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '25px',
          cursor: 'pointer',
          '&:hover': {
            backgroundColor: `${theme.palette.background.paper}`,
          },
        }}
      >
        <Typography
          color={`${theme.palette.primary}`}
          sx={{
            opacity: 0,
            '&:hover': {
              opacity: 1,
            },
            position: 'absolute',
            padding: 2,
          }}
        >
          {sectorData.colorTerciario}
        </Typography>
      </Box>,
      <Box
        key={`${sectorData.id}-${indexSector}-subsectores`}
        sx={{
          maxWidth: 180,
          minHeight: 45,
        }}
      >
        <Stack
          direction="row"
          flexWrap="wrap"
          sx={{
            overflowY: 'scroll-visible',
            scrollbarColor: 'gray transparent',
            overflowX: 'hidden',
            width: '100%',
            justifyContent: 'center',
            maxHeight: 70,
            paddingLeft: 1,
          }}
        >
          {sectorData.subsectores.map((subsector, index) => (
            <Chip
              key={index}
              label={subsector.nombre}
              variant="outlined"
              icon={<Icono color="secondary">{subsector.icono}</Icono>}
              sx={{
                padding: 1,
                margin: '0 0.85rem 0.19rem 0',
              }}
            />
          ))}
        </Stack>
      </Box>,
      <Typography
        component="div"
        key={`${sectorData.id}-${indexSector}-estado`}
      >
        <CustomMensajeEstado
          titulo={sectorData.estado}
          descripcion={sectorData.estado}
          color={
            sectorData.estado === EstadoSector.ACTIVO
              ? 'success'
              : sectorData.estado === EstadoSector.INACTIVO
                ? 'error'
                : 'info'
          }
        />
      </Typography>,
      <Stack
        key={`${sectorData.id}-${indexSector}-acciones`}
        direction="row"
        alignItems="center"
      >
        {permisos.update && (
          <CustomSwitch
            id={`cambiarEstadoSector-${sectorData.id}`}
            titulo={
              sectorData.estado === EstadoSector.ACTIVO
                ? 'Inactivar'
                : 'Activar'
            }
            accion={() => {
              editarEstadoSectorModal(sectorData)
            }}
            // desactivado={sectorData.estado === EstadoSector.INACTIVO}
            desactivado={false} //TODO: COMPRENDER COMO TRABAJA ESTO
            color={
              sectorData.estado === EstadoSector.ACTIVO ? 'success' : 'error'
            }
            marcado={sectorData.estado === EstadoSector.ACTIVO}
            name={
              sectorData.estado === EstadoSector.ACTIVO
                ? 'Inactivar Sector'
                : 'Activar Sector'
            }
          />
        )}
        <IconoTooltip
          id={`editarSector-${sectorData.id}`}
          titulo="Editar"
          color="primary"
          accion={() => {
            editarSectorModal(sectorData)
          }}
          icono="edit"
          name="Editar sector"
        />
      </Stack>,
    ]
  )

  const acciones: Array<ReactNode> = [
    <CustomToggleButton
      id="accionFiltrarSectorToggle"
      key="accionFiltrarSectorToggle"
      icono="search"
      seleccionado={mostrarFiltroSectores}
      cambiar={setMostrarFiltroSectores}
    />,
    <IconoTooltip
      id="actualizarSector"
      titulo="Actualizar"
      key="actualizarSector"
      accion={async () => {
        await obtenerSectoresPeticion()
      }}
      icono="refresh"
      name="Actualizar lista de sectores"
    />,
    <IconoBoton
      id="agregarSector"
      key="agregarSector"
      texto="Agregar"
      icono="add_circle_outline"
      descripcion="Agregar sector"
      accion={async () => {
        await agregarSectorModal()
      }}
    />,
  ]

  const mostrarAlertaRespuesta = (
    respuesta: any,
    tipo: 'success' | 'error'
  ) => {
    Alerta({
      mensaje: InterpreteMensajes(respuesta),
      variant: tipo,
    })
  }

  const obtenerSectoresPeticion = async () => {
    try {
      setLoading(true)
      const respuesta = await sesionPeticion({
        // TODO: Cuando se arregle en la parte de backend cambiar "sector2" a "sector"
        url: `${Constantes.baseUrl}/sector2`,
        params: {
          pagina: pagina,
          limite: limite,
          ...(!filtroSector.length ? {} : { nombre: filtroSector }),
          ...(ordenFiltrado(ordenCriterios).length == 0
            ? {}
            : {
                orden: ordenFiltrado(ordenCriterios).join(','),
              }),
        },
      })
      setSectoresData(respuesta.datos?.filas)
      setTotal(respuesta.datos?.total)
      setErrorData(null)
    } catch (error) {
      imprimir('Error al obtener sectores', error)
      setErrorData(error)
      mostrarAlertaRespuesta(error, 'error')
    } finally {
      setLoading(false)
    }
  }

  const cambiarEstadoSectorPeticion = async (sector: SectorCRUDType) => {
    try {
      // TODO: Cuando se arregle en la parte de backend cambiar "sector2" a "sector"
      const url = `${Constantes.baseUrl}/sector2/${sector.id}/${
        sector.estado === EstadoSector.ACTIVO ? 'inactivacion' : 'activacion'
      }`
      const respuesta = await sesionPeticion({
        url: url,
        method: 'patch',
      })
      mostrarAlertaRespuesta(respuesta, 'success')
      await obtenerSectoresPeticion()
    } catch (e) {
      mostrarAlertaRespuesta(e, 'error')
    } finally {
      setLoading(false)
    }
  }

  const obtenerVistasPeticion = async () => {
    try {
      setLoading(true)
      await delay(500)
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/parametros/TVIS/listado`,
      })
      setVistasData(respuesta.datos)
    } catch (e) {
      imprimir(`Error al obtener vistar`, e)
      mostrarAlertaRespuesta(e, 'error')
    } finally {
      setLoading(false)
    }
  }

  const editarEstadoSectorModal = (sector: SectorCRUDType) => {
    setSectorEdicion(sector)
    setMostrarAlertaEstadoSector(true)
  }
  const editarSectorModal = (sector: SectorCRUDType) => {
    setSectorEdicion(sector)
    setModalSector(true)
  }
  const agregarSectorModal = () => {
    setSectorEdicion(null)
    setModalSector(true)
  }
  const cancelarAlertaEstadoSector = async () => {
    setMostrarAlertaEstadoSector(false)
    await delay(500)
    setSectorEdicion(null)
  }
  const aceptarAlertaEstadoSector = async () => {
    setMostrarAlertaEstadoSector(false)
    if (sectorEdicion) {
      await cambiarEstadoSectorPeticion(sectorEdicion)
    }
    setSectorEdicion(null)
  }
  const cerrarModalSector = async () => {
    setModalSector(false)
    await delay(500)
    setSectorEdicion(null)
  }

  const definirPermisos = async () => {
    setPermisos(await permisoUsuario(router.pathname))
  }

  useEffect(() => {
    definirPermisos().finally()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estaAutenticado])

  useEffect(() => {
    obtenerSectoresPeticion()
      .catch(() => {})
      .finally(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    estaAutenticado,
    pagina,
    limite,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    JSON.stringify(ordenCriterios),
    filtroSector,
  ])

  useEffect(() => {
    if (estaAutenticado) {
      obtenerVistasPeticion()
        .catch(() => {})
        .finally(() => {})
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estaAutenticado])

  useEffect(() => {
    if (!mostrarFiltroSectores) {
      setFiltroSector('')
    }
  }, [mostrarFiltroSectores])

  return (
    <>
      <AlertDialog
        isOpen={mostrarAlertaEstadoSector}
        titulo="Alerta"
        texto={`¿Está seguro de ${
          sectorEdicion?.estado === EstadoSector.ACTIVO
            ? 'Inactivar'
            : 'Activar'
        } a ${titleCase(sectorEdicion?.nombre ?? '')} ?`}
      >
        <Button variant="outlined" onClick={cancelarAlertaEstadoSector}>
          Cancelar
        </Button>
        <Button variant="contained" onClick={aceptarAlertaEstadoSector}>
          Aceptar
        </Button>
      </AlertDialog>
      <CustomDialog
        isOpen={modalSector}
        handleClose={cerrarModalSector}
        title={`${sectorEdicion ? 'Editar' : 'Nuevo'} sector`}
        maxWidth="md"
      >
        <ModalSector
          sector={sectorEdicion}
          vistasData={vistasData}
          accionCorrecta={async () => {
            await cerrarModalSector().finally()
            await obtenerSectoresPeticion().finally()
          }}
          accionCancelar={cerrarModalSector}
        />
      </CustomDialog>
      <LayoutUser title={`Sectores - ${siteName()}`}>
        <CustomDataTable
          titulo="Sectores"
          error={!!errorData}
          cargando={loading}
          acciones={acciones}
          columnas={ordenCriterios}
          cambioOrdenCriterios={setOrdenCriterios}
          contenidoTabla={contenidoTabla}
          filtros={
            mostrarFiltroSectores && (
              <FiltroSectores
                filtroSector={filtroSector}
                accionCorrecta={(filtros) => {
                  setPagina(1)
                  setLimite(10)
                  setFiltroSector(filtros.sector)
                }}
                accionCerrar={() => {}}
              />
            )
          }
          paginacion={
            <Paginacion
              pagina={pagina}
              limite={limite}
              total={total}
              cambioPagina={setPagina}
              cambioLimite={setLimite}
            />
          }
        />
      </LayoutUser>
    </>
  )
}

export default Sectores
