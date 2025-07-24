import { NextPage } from 'next'
import { ReactNode, useEffect, useState } from 'react'
import { useAlerts, useSession } from '../../common/hooks'
import { useAuth } from '../../context/auth'
import { CasbinTypes } from '../../common/types'
import { usePathname } from 'next/navigation'
import {
  Button,
  Collapse,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import { CriterioOrdenType } from '../../common/components/ui/datatable/ordenTypes'
import CustomMensajeEstado from '../../common/components/ui/estados/CustomMensajeEstado'
import { CustomSwitch } from '../../common/components/ui/botones/CustomSwitch'
import {
  AlertDialog,
  CustomDataTable,
  CustomDialog,
  IconoTooltip,
} from '../../common/components/ui'
import { imprimir } from '../../common/utils/imprimir'
import { BotonOrdenar } from '../../common/components/ui/botones/BotonOrdenar'
import { IconoBoton } from '../../common/components/ui/botones/IconoBoton'
import { Constantes } from '../../config'
import { ordenFiltrado } from '../../common/components/ui/datatable/utils'
import {
  delay,
  InterpreteMensajes,
  siteName,
  titleCase,
} from '../../common/utils'
import { Paginacion } from '../../common/components/ui/datatable/Paginacion'
import { LayoutUser } from '../../common/components/layouts'
import { CustomToggleButton } from '../../common/components/ui/botones/CustomToogleButton'
import {
  DepartamentoType,
  EntidadCRUDType,
  NivelType,
} from '../../modules/admin/entidades/types/entidadesCRUDTypes'
import { ModalEntidad } from '../../modules/admin/entidades/ui/ModalEntidad'
import { FiltroEntidades } from '../../modules/admin/entidades/ui/FiltroEntidades'
import { ModalAutoridad } from '../../modules/admin/entidades/ui/ModalAutoridad'
import { ModalCargarAutoridadesExcel } from '../../modules/admin/entidades/ui/ModalCargarAutoridadesExcel'

const Entidades: NextPage = () => {
  const [entidadData, setEntidadData] = useState<EntidadCRUDType[]>([])
  const [departamentosData, setDepartamentosData] = useState<
    DepartamentoType[]
  >([])
  const [nivelesData, setNivelesData] = useState<NivelType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const { Alerta } = useAlerts()
  const [errorData, setErrorData] = useState<any>()
  const [modalEntidad, setModalEntidad] = useState<boolean>(false)
  const [modalAutoridad, setModalAutoridad] = useState<boolean>(false)
  const [modalCargarAutoridadDesdeExcel, setModalCargarAutoridadDesdeExcel] =
    useState<boolean>(false)

  const [mostrarAlertaEstadoEntidad, setMostrarAlertaEstadoEntidad] =
    useState<boolean>(false)

  const [mostrarAlertaEliminarEntidad, setMostrarAlertaEliminarEntidad] =
    useState<boolean>(false)

  const [entidadEdicion, setEntidadEdicion] = useState<
    EntidadCRUDType | undefined | null
  >()

  const [limite, setLimite] = useState<number>(10)
  const [pagina, setPagina] = useState<number>(1)
  const [total, setTotal] = useState<number>(0)

  const [filtroCodigoMefp, setFiltroCodigoMefp] = useState<string>('')
  const [filtroNombre, setFiltroNombre] = useState<string>('')
  const [filtroNivel, setFiltroNivel] = useState<Array<string>>([])
  const [filtroDepartamento, setFiltroDepartamento] = useState<Array<string>>(
    []
  )

  const [mostrarFiltroEntidad, setMostrarFiltroEntidad] =
    useState<boolean>(false)

  const { sesionPeticion } = useSession()
  const { permisoUsuario, estaAutenticado } = useAuth()

  const [, setPermisos] = useState<CasbinTypes>({
    read: false,
    create: false,
    update: false,
    delete: false,
  })

  const theme = useTheme()
  const xs = useMediaQuery(theme.breakpoints.only('xs'))
  const pathname = usePathname()

  const [ordenCriterios, setOrdenCriterios] = useState<
    Array<CriterioOrdenType>
  >([
    { campo: 'codigoEntidad', nombre: 'Codigo MEFP', ordenar: true },
    { campo: 'nombre', nombre: 'Nombre', ordenar: true },
    { campo: 'departamento', nombre: 'Departamento', ordenar: true },
    { campo: 'nivelGobierno', nombre: 'Nivel De Gobierno', ordenar: true },
    { campo: 'estado', nombre: 'Estado' },
    { campo: 'acciones', nombre: 'Acciones' },
  ])

  const contenidoTabla: Array<Array<ReactNode>> = entidadData.map(
    (entidadData, indexEntidad) => [
      <Typography key={`${entidadData.id}-${indexEntidad}-codigoMefp`}>
        {entidadData.codigoMefp}
      </Typography>,
      <Typography
        variant="body2"
        key={`${entidadData.id}-${indexEntidad}-nombre`}
      >
        {entidadData.nombre}
      </Typography>,
      <Typography
        variant="body2"
        key={`${entidadData.id}-${indexEntidad}-departamento`}
      >
        {
          departamentosData.find(
            (departamento) =>
              departamento.codigo === entidadData.codigoDepartamento
          )?.nombre
        }
      </Typography>,
      <Typography
        variant="body2"
        key={`${entidadData.id}-${indexEntidad}-nivelGobierno`}
      >
        {
          nivelesData.find((nivel) => nivel.codigo === entidadData.codigoNivel)
            ?.nombre
        }
      </Typography>,
      <Typography
        component="div"
        key={`${entidadData.id}-${indexEntidad}-estado`}
      >
        <CustomMensajeEstado
          titulo={entidadData.estado}
          descripcion={entidadData.estado}
          color={
            entidadData.estado == 'ACTIVO'
              ? 'success'
              : entidadData.estado == 'INACTIVO'
                ? 'error'
                : 'info'
          }
        />
      </Typography>,
      <Stack
        key={`${entidadData.id}-${entidadData}-acciones`}
        direction="row"
        alignItems="center"
      >
        <CustomSwitch
          id={`cambiarEstadoEntidades-${entidadData.id}`}
          titulo={entidadData.estado == 'ACTIVO' ? 'Inactivar' : 'Activar'}
          accion={() => {
            editarEstadoEntidadModal(entidadData)
          }}
          desactivado={entidadData.estado == 'PENDIENTE'}
          color={entidadData.estado == 'ACTIVO' ? 'success' : 'error'}
          marcado={entidadData.estado == 'ACTIVO'}
          name={
            entidadData.estado == 'ACTIVO'
              ? 'Inactivar Usuario'
              : 'Activar Usuario'
          }
        />
        <IconoTooltip
          id={`editarEntidad-${entidadData.id}`}
          titulo="Editar"
          color="warning"
          accion={() => {
            imprimir(`Editaremos`, entidadData)
            editarEntidadModal(entidadData)
          }}
          icono="edit"
          name="Editar entidad"
        />
        <IconoTooltip
          id={`editarEntidad-${entidadData.id}`}
          titulo="Ver Autoridades"
          color="error"
          accion={() => {}}
          icono="hail"
          name="Ver todas las autoridades de la entidad"
        />
        <IconoTooltip
          id={`editarEntidad-${entidadData.id}`}
          titulo="Ver Datos Generales"
          color="secondary"
          accion={() => {
            //  eliminarEntidadModal(entidadData)
          }}
          icono="addchart"
          name="Ver datos generales de la entidad"
        />
      </Stack>,
    ]
  )

  const acciones: Array<ReactNode> = [
    <CustomToggleButton
      id="accionFiltrarUsuarioToggle"
      key="accionFiltrarUsuarioToggle"
      icono="search"
      seleccionado={mostrarFiltroEntidad}
      cambiar={setMostrarFiltroEntidad}
    />,
    xs && (
      <BotonOrdenar
        id="ordenarEntidad"
        key="ordenarEntidad"
        label="Ordenar Entidad"
        criterios={ordenCriterios}
        cambioCriterios={setOrdenCriterios}
      />
    ),
    <IconoTooltip
      id="actualizarEntidad"
      titulo="Actualizar"
      key="actualizarEntidad"
      accion={async () => {
        await obtenerEntidadPeticion()
      }}
      icono="refresh"
      name="Actualizar lista de usuario"
    />,
    <IconoTooltip
      id="cargarAutoridades"
      titulo="Cargar Autoridades"
      key="cargarAutoridades"
      accion={async () => {
        await setModalCargarAutoridadDesdeExcel(true)
      }}
      icono="upload_file"
      name="Cargar Autoridades desde excel"
    />,
    <IconoBoton
      id="agregarEntidad"
      key="agregarEntidad"
      texto="Nuevo"
      variante={xs ? 'icono' : 'boton'}
      icono="add_circle_outline"
      descripcion="Agregar entidad"
      accion={() => {
        agregarEntidadModal()
      }}
    />,
  ]

  const obtenerEntidadPeticion = async () => {
    try {
      setLoading(true)
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/entidad2`,
        params: {
          pagina: pagina,
          limite: limite,
          ...(filtroCodigoMefp.length == 0
            ? {}
            : { codigoMefp: filtroCodigoMefp }),
          ...(filtroNombre.length == 0 ? {} : { nombre: filtroCodigoMefp }),
          ...(filtroNivel.length == 0
            ? {}
            : { niveles: filtroNivel.join(',') }),
          ...(filtroDepartamento.length == 0
            ? {}
            : { departamentos: filtroDepartamento.join(',') }),
          ...(ordenFiltrado(ordenCriterios).length == 0
            ? {}
            : {
                orden: ordenFiltrado(ordenCriterios).join(','),
              }),
        },
      })
      setEntidadData(respuesta.datos?.filas)
      setTotal(respuesta.datos?.total)
      setErrorData(null)
    } catch (e) {
      imprimir(`Error al obtener entidades`, e)
      setErrorData(e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const cambiarEstadoEntidadPeticion = async (entidad: EntidadCRUDType) => {
    try {
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/entidad/${entidad.id}/${
          entidad.estado == 'ACTIVO' ? 'inactivacion' : 'activacion'
        }`,
        method: 'patch',
      })
      imprimir(`respuesta inactivar entidad: ${respuesta}`)
      Alerta({
        mensaje: InterpreteMensajes(respuesta),
        variant: 'success',
      })
      await obtenerEntidadPeticion()
    } catch (e) {
      imprimir(`Error al inactivar entidad`, e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const eliminarEntidadPeticion = async (entidad: EntidadCRUDType) => {
    try {
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/entidad/${entidad.id}/eliminar`,
        method: 'patch',
      })
      imprimir(`respuesta eliminar entidad: ${respuesta}`)
      Alerta({
        mensaje: 'Registro eliminado con éxito', // InterpreteMensajes(respuesta),
        variant: 'success',
      })
      await obtenerEntidadPeticion()
    } catch (e) {
      imprimir(`Error al eliminar entidad`, e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const obtenerDepartamentosPeticion = async () => {
    try {
      setLoading(true)
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/parametros/DPTOS/listado`,
      })
      setDepartamentosData(respuesta.datos)
      setErrorData(null)
    } catch (e) {
      imprimir(`Error al obtener categoria`, e)
      setErrorData(e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
      throw e
    } finally {
      setLoading(false)
    }
  }

  const obtenerNivelesGobiernoPeticion = async () => {
    try {
      setLoading(true)
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/parametros/NV/listado`,
      })
      setNivelesData(respuesta.datos)
      setErrorData(null)
    } catch (e) {
      imprimir(`Error al obtener el nivel de gobierno`, e)
      setErrorData(e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
      throw e
    } finally {
      setLoading(false)
    }
  }

  const agregarEntidadModal = () => {
    setEntidadEdicion(null)
    setModalEntidad(true)
  }

  const editarEstadoEntidadModal = (entidad: EntidadCRUDType) => {
    setEntidadEdicion(entidad)
    setMostrarAlertaEstadoEntidad(true)
  }

  const editarEntidadModal = (entidad: EntidadCRUDType) => {
    setEntidadEdicion(entidad)
    setModalEntidad(true)
  }

  const aceptarAlertaEstadoEntidad = async () => {
    setMostrarAlertaEstadoEntidad(false)
    if (entidadEdicion) {
      await cambiarEstadoEntidadPeticion(entidadEdicion)
    }
    setEntidadEdicion(null)
  }

  const cancelarAlertaEstadoEntidad = async () => {
    setMostrarAlertaEstadoEntidad(false)
    await delay(500)
    setEntidadEdicion(null)
  }

  const aceptarAlertaEliminarEntidad = async () => {
    setMostrarAlertaEliminarEntidad(false)
    if (entidadEdicion) {
      await eliminarEntidadPeticion(entidadEdicion)
    }
    setEntidadEdicion(null)
  }

  const cancelarAlertaEliminarEntidad = async () => {
    setMostrarAlertaEliminarEntidad(false)
    await delay(500)
    setEntidadEdicion(null)
  }

  const cerrarModalEntidad = async () => {
    setModalEntidad(false)
    await delay(500)
    setEntidadEdicion(null)
  }

  const cerrarModalAutoridad = async () => {
    setModalAutoridad(false)
    await delay(500)
  }
  const cerrarModalCargarAutoridadDesdeExcel = async () => {
    setModalCargarAutoridadDesdeExcel(false)
    await delay(500)
  }

  const definirPermisos = async () => {
    setPermisos(await permisoUsuario(pathname))
  }

  useEffect(() => {
    imprimir('entidades..')
    definirPermisos().finally()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (estaAutenticado) {
      Promise.all([
        obtenerDepartamentosPeticion(),
        obtenerNivelesGobiernoPeticion(),
      ])
        .then(() => {})
        .catch(() => {})
        .finally(() => {})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estaAutenticado])

  useEffect(() => {
    if (estaAutenticado) {
      obtenerEntidadPeticion()
        .catch(() => {})
        .finally(() => {})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    pagina,
    limite,
    filtroCodigoMefp,
    filtroNombre,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    JSON.stringify(ordenCriterios),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    JSON.stringify(filtroNivel),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    JSON.stringify(filtroDepartamento),
    estaAutenticado,
  ])

  useEffect(() => {
    if (!mostrarFiltroEntidad) {
      setFiltroCodigoMefp('')
      setFiltroNombre('')
      setFiltroNivel([])
      setFiltroDepartamento([])
    }
  }, [mostrarFiltroEntidad])

  return (
    <>
      <AlertDialog
        isOpen={mostrarAlertaEstadoEntidad}
        titulo="Alerta"
        texto={`¿Está seguro de ${
          entidadEdicion?.estado == 'ACTIVO' ? 'inactivar' : 'activar'
        } a ${titleCase(entidadEdicion?.nombre ?? '')} ?`}
      >
        <Button variant="outlined" onClick={cancelarAlertaEstadoEntidad}>
          Cancelar
        </Button>
        <Button variant="contained" onClick={aceptarAlertaEstadoEntidad}>
          Aceptar
        </Button>
      </AlertDialog>

      {/* Alerta que pregunta si desea eliminar entidad */}
      <AlertDialog
        isOpen={mostrarAlertaEliminarEntidad}
        titulo="Alerta"
        texto={`¿Está seguro de eliminar la entidad ${titleCase(entidadEdicion?.nombre ?? '')} ?`}
      >
        <Button variant="outlined" onClick={cancelarAlertaEliminarEntidad}>
          Cancelar
        </Button>
        <Button variant="contained" onClick={aceptarAlertaEliminarEntidad}>
          Aceptar
        </Button>
      </AlertDialog>

      <CustomDialog
        isOpen={modalEntidad}
        title={
          entidadEdicion
            ? `Editar entidad ${titleCase(entidadEdicion?.nombre ?? '')}`
            : 'Agregar nueva entidad'
        }
        handleClose={cerrarModalEntidad}
      >
        <ModalEntidad
          entidad={entidadEdicion}
          nivelesData={nivelesData}
          departamentosData={departamentosData}
          accionCorrecta={async () => {
            await obtenerEntidadPeticion()
            cerrarModalEntidad()
          }}
          accionCancelar={cerrarModalEntidad}
        />
      </CustomDialog>
      <CustomDialog
        isOpen={modalAutoridad}
        title={
          entidadEdicion
            ? `Editar Autoridades ${titleCase(entidadEdicion?.nombre ?? '')}`
            : 'Crear autoridades'
        }
        handleClose={cerrarModalAutoridad}
      >
        <ModalAutoridad
          accionCorrecta={function (): void {
            throw new Error('Function not implemented.')
          }}
          accionCancelar={function (): void {
            throw new Error('Function not implemented.')
          }}
        />
      </CustomDialog>
      <CustomDialog
        isOpen={modalCargarAutoridadDesdeExcel}
        title={
          entidadEdicion
            ? `Editar Autoridades ${titleCase(entidadEdicion?.nombre ?? '')}`
            : 'Crear autoridades'
        }
        handleClose={cerrarModalCargarAutoridadDesdeExcel}
      >
        <ModalCargarAutoridadesExcel
          accionCorrecta={function (): void {
            throw new Error('Function not implemented.')
          }}
          accionCancelar={function (): void {
            throw new Error('Function not implemented.')
          }}
        />
      </CustomDialog>
      <LayoutUser title={`Entidades - ${siteName()}`}>
        <CustomDataTable
          titulo="Entidades"
          error={!!errorData}
          cargando={loading}
          acciones={acciones}
          columnas={ordenCriterios}
          cambioOrdenCriterios={setOrdenCriterios}
          contenidoTabla={contenidoTabla}
          filtros={
            <Collapse in={mostrarFiltroEntidad} unmountOnExit>
              <FiltroEntidades
                nivelesDisponibles={nivelesData}
                departamentosDisponibles={departamentosData}
                filtroCodigoMefp={filtroCodigoMefp}
                filtroNombre={filtroNombre}
                filtroNivel={filtroNivel}
                filtroDepartamento={filtroDepartamento}
                accionCorrecta={(filtros) => {
                  setPagina(1)
                  setLimite(10)
                  setFiltroCodigoMefp(filtros.codigoMefp)
                  setFiltroNombre(filtros.nombre)
                  setFiltroNivel(filtros.codigoNivel)
                  setFiltroDepartamento(filtros.codigoDepartamento)
                }}
              />
            </Collapse>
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

export default Entidades
