import { NextPage } from 'next'
import { ReactNode, useEffect, useState } from 'react'
import { useAlerts, useSession } from '../../common/hooks'
import { CriterioOrdenType } from '../../common/components/ui/datatable/ordenTypes'
import { Button, Stack, Typography } from '@mui/material'
import CustomMensajeEstado from '../../common/components/ui/estados/CustomMensajeEstado'
import { CustomSwitch } from '../../common/components/ui/botones/CustomSwitch'
import { imprimir } from '../../common/utils/imprimir'
import {
  AlertDialog,
  CustomDataTable,
  CustomDialog,
  IconoTooltip,
} from '../../common/components/ui'
import { Constantes } from '../../config'
import {
  delay,
  InterpreteMensajes,
  siteName,
  titleCase,
} from '../../common/utils'
import { IconoBoton } from '../../common/components/ui/botones/IconoBoton'
import { LayoutUser } from '../../common/components/layouts'
import { Paginacion } from '../../common/components/ui/datatable/Paginacion'
import { SectorCRUDType } from '../../modules/admin/sectores/types/sectorCRUDTypes'
import { VistaModalSector } from '../../modules/admin/sectores/ui/modalSectores'

const Sectores: NextPage = () => {
  //datos de sector
  const [sectoresData, setSectoresData] = useState<SectorCRUDType[]>([])

  //Flag que indica que hay un proceso cargando visualmente
  const [loading, setLoading] = useState<boolean>(true)

  // Hook para mostrar alertas
  const { Alerta } = useAlerts()

  /// Indicador de error en una petición
  const [errorData, setErrorData] = useState<any>()

  /// Indicador para mostrar una ventana modal de sector
  const [modalSector, setModalSector] = useState(false)

  /// Indicador para mostrar una vista de alerta de cambio de estado
  const [mostrarAlertaEstadoSector, setMostrarAlertaEstadoSector] =
    useState(false)

  /// Variable que contiene el estado del sector que se está editando
  const [sectorEdicion, setSectorEdicion] = useState<
    SectorCRUDType | undefined | null
  >()

  // Variables de paginado
  const [limite, setLimite] = useState<number>(10)
  const [pagina, setPagina] = useState<number>(1)
  const [total, setTotal] = useState<number>(0)

  const { sesionPeticion } = useSession()
  
  const [ordenCriterios, setOrdenCriterios] = useState<
    Array<CriterioOrdenType>
  >([
    { campo: 'nombre', nombre: 'Nombre', ordenar: true },
    { campo: 'colorPrimario', nombre: 'Color Primario' },
    { campo: 'colorSecundario', nombre: 'Color Secundario' },
    { campo: 'colorTerciario', nombre: 'Color Terciario' },
    { campo: 'estado', nombre: 'Estado', ordenar: true },
    { campo: 'acciones', nombre: 'Acciones' },
  ])

  //Contenido del data table
  const contenidoTabla: Array<Array<ReactNode>> = sectoresData.map(
    (sectorData, indexSector) => [
      <Typography
        key={`${sectorData.id}-${indexSector}-nombre`}
        variant={'body2'}
      >
        {sectorData.nombre}
      </Typography>,

      <div
        key={`${sectorData.id}-${indexSector}-colorPrimario`}
        style={{
          display: 'flex',
          width: '100px',
          height: '30px',
          backgroundColor: sectorData.colorPrimario,
          textTransform: 'uppercase',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '25px 25px 25px 25px',
          color: 'black',
        }}
      >
        {sectorData.colorPrimario}
      </div>,

      <div
        key={`${sectorData.id}-${indexSector}-colorSecundario`}
        style={{
          display: 'flex',
          width: '100px',
          height: '30px',
          backgroundColor: sectorData.colorSecundario,
          textTransform: 'uppercase',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '25px 25px 25px 25px',
          color: 'black',
        }}
      >
        {sectorData.colorSecundario}
      </div>,

      <div
        key={`${sectorData.id}-${indexSector}-colorTerciario`}
        style={{
          display: 'flex',
          width: '100px',
          height: '30px',
          backgroundColor: sectorData.colorTerciario,
          color: 'black',
          textTransform: 'uppercase',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '25px 25px 25px 25px',
        }}
      >
        {sectorData.colorTerciario}
      </div>,

      // Estado
      <Typography
        component={'div'}
        key={`${sectorData.id}-${indexSector}-estado`}
      >
        <CustomMensajeEstado
          titulo={sectorData.estado}
          descripcion={sectorData.estado}
          color={
            sectorData.estado === 'ACTIVO'
              ? 'success'
              : sectorData.estado === 'INACTIVO'
                ? 'error'
                : 'info'
          }
        />
      </Typography>,

      // Acciones
      <Stack
        key={`${sectorData.id}-${indexSector}-acciones`}
        direction={'row'}
        alignItems={'center'}
      >
        <CustomSwitch
          id={`cambiarEstadoSector-${sectorData.id}`}
          titulo={sectorData.estado === 'ACTIVO' ? 'Inactivar' : 'Activar'}
          accion={() => {
            editarEstadoSectorModal(sectorData)
          }}
          desactivado={sectorData.estado === 'PENDIENTE'}
          color={sectorData.estado === 'ACTIVO' ? 'success' : 'error'}
          marcado={sectorData.estado === 'ACTIVO'}
          name={
            sectorData.estado === 'ACTIVO'
              ? 'Inactivar Sector'
              : 'Activar Sector'
          }
        />
        <IconoTooltip
          id={`editarSector-${sectorData.id}`}
          titulo={'Editar'}
          color={'primary'}
          accion={() => {
            editarSectorModal(sectorData)
          }}
          icono={'edit'}
          name={'Editar sector'}
        />
      </Stack>,
    ]
  )

  // Acciones para data table
  const acciones: Array<ReactNode> = [
    <IconoTooltip
      id={'actualizarSector'}
      titulo={'Actualizar'}
      key={'actualizarSector'}
      accion={async () => {
        await obtenerSectoresPeticion()
      }}
      icono={'refresh'}
      name={'Actualizar lista de sectores'}
    />,
    <IconoBoton
      id={'agregarSector'}
      key={'agregarSector'}
      texto={'Agregar'}
      icono={'add_circle_outline'}
      descripcion={'Agregar sector'}
      accion={() => {
        agregarSectorModal()
      }}
    />,
  ]

  // Petición que obtiene lista de sectores
  const obtenerSectoresPeticion = async () => {
    try {
      setLoading(true)

      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/sector2`,
        params: {
          pagina: pagina,
          limite: limite,
        },
      })

      setSectoresData(respuesta.datos?.filas)
      setTotal(respuesta.datos?.total)
      setErrorData(null)
    } catch (e) {
      imprimir('Error al obtener sectores', e)
      setErrorData(e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      setLoading(false)
    }
  }

  /// Petición que cambia el estado de un sector
  const cambiarEstadoSectorPeticion = async (sector: SectorCRUDType) => {
    try {
      const url = `${Constantes.baseUrl}/sector2/${sector.id}/${
        sector.estado === 'ACTIVO' ? 'inactivacion' : 'activacion'
      }`
      const respuesta = await sesionPeticion({
        url: url,
        method: 'patch',
      })
      Alerta({
        mensaje: InterpreteMensajes(respuesta),
        variant: 'success',
      })
      await obtenerSectoresPeticion()
    } catch (e) {
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      setLoading(false)
    }
  }

  // Método que muestra alerta de cambio de estado
  const editarEstadoSectorModal = (sector: SectorCRUDType) => {
    setSectorEdicion(sector)
    setMostrarAlertaEstadoSector(true) 
  }

  /// Método abre una ventana modal para un sector existente
  const editarSectorModal = (sector: SectorCRUDType) => {
    setSectorEdicion(sector)
    setModalSector(true)
  }

  /// Método abre una ventana modal para un sector nuevo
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

  useEffect(() => {
    obtenerSectoresPeticion()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <AlertDialog
        isOpen={mostrarAlertaEstadoSector}
        titulo={'Alerta'}
        texto={`¿Está seguro de ${
          sectorEdicion?.estado === 'ACTIVO' ? 'inactivar' : 'activar'
        } a ${titleCase(sectorEdicion?.nombre ?? '')} ?`}
      >
        <Button variant={'outlined'} onClick={cancelarAlertaEstadoSector}>
          Cancelar
        </Button>
        <Button variant={'contained'} onClick={aceptarAlertaEstadoSector}>
          Aceptar
        </Button>
      </AlertDialog>
      <CustomDialog
        isOpen={modalSector}
        handleClose={cerrarModalSector}
        title={sectorEdicion ? 'Editar sector' : 'Nuevo sector'}
      >
        <VistaModalSector
          sector={sectorEdicion}
          accionCorrecta={() => {
            cerrarModalSector().finally()
            obtenerSectoresPeticion().finally()
          }}
          accionCancelar={cerrarModalSector}
        />
      </CustomDialog>
      <LayoutUser title={`Sectores - ${siteName()}`}>
        <CustomDataTable
          titulo={'Sectores'}
          error={!!errorData}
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
      </LayoutUser>
    </>
  )
}

export default Sectores
