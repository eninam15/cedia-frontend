/* eslint-disable react/jsx-key */
import { ReactNode, useEffect, useState } from 'react'
import { useAlerts, useSession } from '../../common/hooks'
import { CasbinTypes } from '../../common/types'
import { useRouter } from 'next/router'
import { CriterioOrdenType } from '../../common/components/ui/datatable/ordenTypes'
import {
  Box,
  Chip,
  Grid,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import CustomMensajeEstado from '../../common/components/ui/estados/CustomMensajeEstado'
import { CustomSwitch } from '../../common/components/ui/botones/CustomSwitch'
import { CustomDataTable, IconoTooltip } from '../../common/components/ui'
import { useAuth } from '../../context/auth'
import { Constantes } from '../../config'
import { ordenFiltrado } from '../../common/components/ui/datatable/utils'
import { imprimir } from '../../common/utils/imprimir'
import { InterpreteMensajes } from '../../common/utils'
import { RolType } from '../../modules/admin/usuarios/types/usuariosCRUDTypes'
import { DatoGeneralCRUDType } from '../../modules/datos-generales/types/datosGeneralesCRUDType'
import { Paginacion } from '../../common/components/ui/datatable/Paginacion'
import { CustomToggleButton } from '../../common/components/ui/botones/CustomToogleButton'
import { BotonOrdenar } from '../../common/components/ui/botones/BotonOrdenar'
import { IconoBoton } from '../../common/components/ui/botones/IconoBoton'

const DatosGenerales = () => {
  const [datoGeneralData, setDatoGeneralData] = useState<DatoGeneralCRUDType[]>(
    []
  )
  const [loading, setLoading] = useState<boolean>(true)
  const { Alerta } = useAlerts()
  const [modalDatoGeneral, setModalDatoGeneral] = useState(false)
  const [mostrarAlertaEstadoDatoGeneral, setMostrarAlertaEstadoDatoGeneral] =
    useState(false)
  //   const [usuarioEdicion, setUsuarioEdicion] = useState<
  //   UsuarioCRUDType | undefined | null
  // >()

  const [rolesData, setRolesData] = useState<RolType[]>([])

  const [limite, setLimite] = useState<number>(10)
  const [pagina, setPagina] = useState<number>(1)
  const [total, setTotal] = useState<number>(0)

  const [filtroDatoGeneral, setFiltroDatoGeneral] = useState<string>('')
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
        {datoGeneralDatas.niveles.map((itemNivel, indexNivel) => (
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
              // editarEstadoUsuarioModal(usuarioData)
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
              // imprimir(`Editaremos`, usuarioData)
              // editarUsuarioModal(usuarioData)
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
      accion={() => {}}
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
        accion={() => {}}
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

  const definirPermisos = async () => {
    setPermisos(await permisoUsuario(router.pathname))
  }

  useEffect(() => {
    definirPermisos().finally()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estaAutenticado])

  useEffect(() => {
    if (estaAutenticado)
      obtenerRolesPeticion()
        .then(() => {
          obtenerDatoGeneralPeticion()
            .catch(() => {})
            .finally(() => {})
        })
        .catch(() => {})
        .finally(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    estaAutenticado,
    pagina,
    limite,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    JSON.stringify(ordenCriterios),
    filtroDatoGeneral,
  ])

  return (
    <>
      <CustomDataTable
        titulo="Datos Generales"
        cargando={loading}
        acciones={acciones}
        columnas={ordenCriterios}
        cambioOrdenCriterios={setOrdenCriterios}
        contenidoTabla={contenidoTabla}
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
    </>
  )
}

export default DatosGenerales
