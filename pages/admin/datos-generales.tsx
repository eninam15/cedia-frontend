/* eslint-disable react/jsx-key */
import { AwaitedReactNode, JSXElementConstructor, ReactElement, ReactNode, ReactPortal, useEffect, useState } from 'react'
import { useAlerts, useSession } from '../../common/hooks'
import { CasbinTypes } from '../../common/types'
import { useRouter } from 'next/router'
import { CriterioOrdenType } from '../../common/components/ui/datatable/ordenTypes'
import {
  Box,
  Button,
  Chip,
  Grid,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import CustomMensajeEstado from '../../common/components/ui/estados/CustomMensajeEstado'
import { CustomSwitch } from '../../common/components/ui/botones/CustomSwitch'
import { AlertDialog, CustomDataTable, CustomDialog, IconoTooltip } from '../../common/components/ui'
import { useAuth } from '../../context/auth'
import { Constantes } from '../../config'
import { ordenFiltrado } from '../../common/components/ui/datatable/utils'
import { imprimir } from '../../common/utils/imprimir'
import { delay, InterpreteMensajes, siteName, titleCase } from '../../common/utils'
import { RolType } from '../../modules/admin/usuarios/types/usuariosCRUDTypes'
import { CreaEtidatDatoGeneralType, DatoGeneralCRUDType, TipoDeDatoType } from '../../modules/datos-generales/types/datoGeneralCRUDType'
import { Paginacion } from '../../common/components/ui/datatable/Paginacion'
import { CustomToggleButton } from '../../common/components/ui/botones/CustomToogleButton'
import { BotonOrdenar } from '../../common/components/ui/botones/BotonOrdenar'
import { IconoBoton } from '../../common/components/ui/botones/IconoBoton'
import { LayoutUser } from '../../common/components/layouts'
import { FitroDatosGenerales, NivelType } from '../../modules/datos-generales/ui/FiltroDatosGenerales'
import { VistaModalDatoGeneral } from '../../modules/datos-generales/ui/ModalDatoGeneral'
import { Servicios } from '../../common/services'
import { CrearEditarEntidadType } from '../../modules/admin/entidades/types/entidadesCRUDTypes'

const DatosGenerales = () => {
  const [datoGeneralData, setDatoGeneralData] = useState<DatoGeneralCRUDType[]>(
    []
  )
  const [loading, setLoading] = useState<boolean>(true)
  const { Alerta } = useAlerts()
  const [modalDatoGeneral, setModalDatoGeneral] = useState(false)
  const [mostrarAlertaEstadoDatoGeneral, setMostrarAlertaEstadoDatoGeneral] =
    useState(false)
  const [datoGeneralEdicion, setDatoGeneralEdicion] = useState<
    DatoGeneralCRUDType | undefined | null
  >()

  const [rolesData, setRolesData] = useState<RolType[]>([])
  const [nivelesData, setNivelesData] = useState<NivelType[]>([])
  const [tipoDatos, setTipoDatos] = useState<TipoDeDatoType[]>([])

  const [limite, setLimite] = useState<number>(10)
  const [pagina, setPagina] = useState<number>(1)
  const [total, setTotal] = useState<number>(0)

  const [filtroDatoGeneral, setFiltroDatoGeneral] = useState<string>('')
  const [filtroNiveles, setFitlroNiveles] = useState<string[]>([])
  const [mostrarFiltroDatosGenerales, setMostrarFiltroDatosGenerales] =
    useState(false)

  const { sesionPeticion } = useSession()
  const { estaAutenticado, permisoUsuario } = useAuth()

  const [permisos, setPermisos] = useState<CasbinTypes>({
    read: false,
    create: false,
    update: false,
    delete: false,
  })

  const theme = useTheme()
  const xs = useMediaQuery(theme.breakpoints.only('xs'))
  const router = useRouter()

  const [ordenCriterios, setOrdenCriterios] = useState<
    Array<CriterioOrdenType>
  >([
    { campo: 'id', nombre: 'ID', ordenar: true },
    { campo: 'nombre', nombre: 'Nombre', ordenar: true },
    { campo: 'tipo', nombre: 'Tipo' },
    { campo: 'nivel', nombre: 'Nivel', ordenar: true },
    { campo: 'estado', nombre: 'Estado', ordenar: true },
    { campo: 'acciones', nombre: 'Acciones' },
  ])

  const contenidoTabla: Array<Array<ReactNode>> = datoGeneralData.map(
    (datoGeneralDatas, indexDatoGeneral) => [
      <Typography key={`${datoGeneralDatas.id}-${indexDatoGeneral}-id`}>
        {datoGeneralDatas.id}
      </Typography>,
      <div key={`${datoGeneralDatas.id}-${indexDatoGeneral}-nombre`}>
        <Typography variant={'body2'}>{datoGeneralDatas.nombre}</Typography>
      </div>,
      <Box key={`${datoGeneralDatas.id}-${indexDatoGeneral}-tipo`}>
        <Chip
          size={'small'}
          label={`${datoGeneralDatas.tipo}`}
          variant="outlined"
        />
      </Box>,
      <Grid key={`${datoGeneralDatas.id}-${indexDatoGeneral}-niveles`}>
        {datoGeneralDatas.niveles.map((itemNivel: { id: any; codigo: string | number | bigint | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<AwaitedReactNode> | null | undefined }, indexNivel: any) => (
          <Chip
            key={`nivel-dato-general-${indexNivel}-${itemNivel.id}`}
            label={itemNivel.codigo}
            sx={{ m: 0.1 }}
          />
        ))}
      </Grid>,
      <Typography
        component={'div'}
        key={`${datoGeneralDatas.id}-${indexDatoGeneral}-estado`}
      >
        <CustomMensajeEstado
          titulo={datoGeneralDatas.estado}
          descripcion={datoGeneralDatas.estado}
          color={
            datoGeneralDatas.estado == 'ACTIVO'
              ? 'success'
              : datoGeneralDatas.estado == 'INACTIVO'
                ? 'error'
                : 'info'
          }
        />
      </Typography>,
      <Stack
        key={`${datoGeneralDatas.id}-${indexDatoGeneral}-acciones`}
        direction={'row'}
        alignItems={'center'}
      >
        {permisos.update && (
          <CustomSwitch
            id={`cambiarEstadoUsuario-${datoGeneralDatas.id}`}
            titulo={
              datoGeneralDatas.estado == 'ACTIVO' ? 'Inactivar' : 'Activar'
            }
            accion={() => {
              editarEstadoUsuarioModal(datoGeneralDatas)
            }}
            desactivado={datoGeneralDatas.estado == 'PENDIENTE'}
            color={datoGeneralDatas.estado == 'ACTIVO' ? 'success' : 'error'}
            marcado={datoGeneralDatas.estado == 'ACTIVO'}
            name={
              datoGeneralDatas.estado == 'ACTIVO'
                ? 'Inactivar Usuario'
                : 'Activar Usuario'
            }
          />
        )}
        {permisos.update && (
          <IconoTooltip
            id={`editarUsusario-${datoGeneralDatas.id}`}
            titulo={'Editar'}
            color={'primary'}
            accion={() => {
              imprimir(`Editaremos`, datoGeneralDatas)
              editarDatoGeneralModal(datoGeneralDatas)
            }}
            icono={'edit'}
            name={'Editar dato general'}
          />
        )}
      </Stack>,
    ]
  )

  const acciones: Array<ReactNode> = [
    <CustomToggleButton
      id="accionFiltrarDatoGeneralToggle"
      key="accionFiltrarDatoGeneralToggle"
      icono="search"
      seleccionado={mostrarFiltroDatosGenerales}
      cambiar={setMostrarFiltroDatosGenerales}
    />,
    xs && (
      <BotonOrdenar
        id="ordenarDatosGenerales"
        key="ordenarDatosGenerales"
        label="Ordenar datos generales"
        criterios={ordenCriterios}
        cambioCriterios={setOrdenCriterios}
      />
    ),
    <IconoTooltip
      id="actualizarDatoGeneral"
      titulo="Actualizar"
      key="actualizarDatosGeneral"
      accion={async () => { await obtenerDatoGeneralPeticion() }}
      icono="refresh"
      name="Actualizar lista de datos generales"
    />,
    permisos.create && (
      <IconoBoton
        id="agregarDatoGeneral"
        key="agregarDatoGeneral"
        texto="Agregar"
        variante={xs ? 'icono' : 'boton'}
        icono="add_circle_outline"
        descripcion="Agregar dato general"
        accion={() => { agregarDatoGeneralModal() }}
      />
    ),
  ]

  const obtenerDatoGeneralPeticion = async () => {
    try {
      setLoading(true)
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/datoGeneral2/datos-generales`,
        params: {
          pagina: pagina,
          limite: limite,
          ...(filtroDatoGeneral.length == 0
            ? {}
            : { filtro: filtroDatoGeneral }),
          ...(ordenFiltrado(ordenCriterios).length == 0
            ? {}
            : {
              orden: ordenFiltrado(ordenCriterios).join(','),
            }),
        },
      })
      const [filas, total] = respuesta.datos
      setDatoGeneralData(filas)
      setTotal(total)
    } catch (e) {
      imprimir('Error al obtner datos generales', e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const obtenerRolesPeticion = async () => {
    try {
      setLoading(true)
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/autorizacion/roles`,
      })
      setRolesData(respuesta.datos)
    } catch (e) {
      imprimir(`Error al obtener roles`, e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
      throw e
    } finally {
      setLoading(false)
    }
  }

  const obtenerDatoNiveles = async () => {
    try {
      setLoading(true)
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/entidad2/niveles-gobierno`
      })
      setNivelesData(respuesta.datos)
    } catch (e) {
      imprimir('Error al obtener los niveles')
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const obtenerTipoDatos = async () => {
    try {
      setLoading(true)
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/parametros/DAT/listado`
      })
      setTipoDatos(respuesta.datos)
    } catch (e) {
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const cambiarEstadoDatoGeneralPeticion = async (datoGeneral: DatoGeneralCRUDType) => {
    try {
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/datoGeneral2/${datoGeneral.id}/${datoGeneral.estado == 'ACTIVO' ? 'inactivacion' : 'activacion'}`,
        method: 'patch',
      })
      imprimir(`respuesta inactivar dato general: ${respuesta}`)
      Alerta({
        mensaje: InterpreteMensajes(respuesta),
        variant: 'success',
      })
      await obtenerDatoGeneralPeticion() 
    } catch (e) {
      imprimir(`Error al inactivar dato general`, e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const agregarDatoGeneralModal = () => {
    setDatoGeneralEdicion(null)
    setModalDatoGeneral(true)
  }

  const editarDatoGeneralModal = (datoGeneral: DatoGeneralCRUDType) => {
    setDatoGeneralEdicion(datoGeneral)
    setModalDatoGeneral(true)
  }

  const cancelarAlertaEstadoDatoGeneral = async () => {
    setMostrarAlertaEstadoDatoGeneral(false)
    await delay(500)
    setDatoGeneralEdicion(null)
  }

  const aceptarAlertaEstadoDatoGeneral = async () => {
    setMostrarAlertaEstadoDatoGeneral(false)
    if (datoGeneralEdicion) {
      await cambiarEstadoDatoGeneralPeticion(datoGeneralEdicion)
    }
    setDatoGeneralEdicion(null)
  }

  const editarEstadoUsuarioModal = (datoGeneral: DatoGeneralCRUDType) => {
    setDatoGeneralEdicion(datoGeneral)
    setMostrarAlertaEstadoDatoGeneral(true)
  }

  const definirPermisos = async () => {
    setPermisos(await permisoUsuario(router.pathname))
  }

  const cerrarModalDatoGeneral = async () => {
    setModalDatoGeneral(false)
    await delay(500)
    setDatoGeneralEdicion(null)
  }

  useEffect(() => {
    definirPermisos().finally()
    obtenerTipoDatos().finally()
    obtenerDatoNiveles().finally()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estaAutenticado])

  useEffect(() => {
    if (estaAutenticado)
      obtenerRolesPeticion()
        .then(() => {
          obtenerDatoGeneralPeticion()
            .catch(() => { })
            .finally(() => { })
        })
        .catch(() => { })
        .finally(() => { })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    estaAutenticado,
    pagina,
    limite,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    JSON.stringify(ordenCriterios),
    filtroDatoGeneral,
  ])

  useEffect(() => {
    if (!mostrarFiltroDatosGenerales) {
      setFiltroDatoGeneral('')
      setFitlroNiveles([])
    }
  }, [mostrarFiltroDatosGenerales])

  return (
    <>
      <AlertDialog
        isOpen={mostrarAlertaEstadoDatoGeneral}
        titulo={'Alerta'}
        texto={`¿Está seguro de ${datoGeneralEdicion?.estado == 'ACTIVO' ? 'inactivar' : 'activar'} a ${titleCase(datoGeneralEdicion?.nombre ?? '')} ?`}
      >
        <Button variant="outlined" onClick={cancelarAlertaEstadoDatoGeneral}>
          Cancelar
        </Button>
        <Button variant="contained" onClick={aceptarAlertaEstadoDatoGeneral}>
          Aceptar
        </Button>
      </AlertDialog>
      <CustomDialog
        isOpen={modalDatoGeneral}
        handleClose={cerrarModalDatoGeneral}
        title={datoGeneralEdicion ? 'Editar dato general' : 'Nuevo dato general'}
      >
        <VistaModalDatoGeneral
          datoGeneral={datoGeneralEdicion}
          niveles={nivelesData}
          tipoDatos={tipoDatos}
          accionCorrecta={() => {
            cerrarModalDatoGeneral().finally()
            obtenerDatoGeneralPeticion().finally()
          }}
          accionCancelar={cerrarModalDatoGeneral}
        />
      </CustomDialog>

      <LayoutUser title={`Datos Generales - ${siteName()}`}>
        <CustomDataTable
          titulo="Datos Generales"
          cargando={loading}
          acciones={acciones}
          columnas={ordenCriterios}
          cambioOrdenCriterios={setOrdenCriterios}
          contenidoTabla={contenidoTabla}
          filtros={
            mostrarFiltroDatosGenerales && (
              <FitroDatosGenerales
                nivelesDisponibles={nivelesData}
                filtroNiveles={filtroNiveles}
                filtroDatoGeneral={filtroDatoGeneral}
                accionCorrecta={(filtros) => {
                  setPagina(1)
                  setLimite(10)
                  setFitlroNiveles(filtros.niveles)
                  setFiltroDatoGeneral(filtros.datoGeneral)
                }}
                accioncerrar={() => { }}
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
        ></CustomDataTable>
      </LayoutUser>
    </>
  )
}

export default DatosGenerales
