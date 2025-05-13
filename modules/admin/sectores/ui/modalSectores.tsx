import React, { useState } from 'react'
import { CrearEditarSectorType, SectorCRUDType } from '../types/sectorCRUDTypes'
import { useAlerts, useSession } from '../../../../common/hooks'
import { useForm } from 'react-hook-form'
import { delay, InterpreteMensajes } from '../../../../common/utils'
import { Constantes } from '../../../../config'
import { imprimir } from '../../../../common/utils/imprimir'
import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  Grid,
  Typography,
} from '@mui/material'
import { FormInputText } from '../../../../common/components/ui/form'

export interface ModalSectorType {
  sector?: SectorCRUDType | null
  accionCorrecta: () => void
  accionCancelar: () => void
}

export const VistaModalSector = ({
  sector,
  accionCorrecta,
  accionCancelar,
}: ModalSectorType) => {
  // Flag que indica que hay un proceso en ventana modal cargando visualmente
  const [loadingModal, setLoadingModal] = useState<boolean>(false)

  const { Alerta } = useAlerts()
  const { sesionPeticion } = useSession()

  const { handleSubmit, control } = useForm<CrearEditarSectorType>({
    defaultValues: {
      id: sector?.id,
      colorPrimario: sector?.colorPrimario || '#000',
      colorSecundario: sector?.colorSecundario || '#000',
      colorTerciario: sector?.colorTerciario || '#000',
      nombre: sector?.nombre || '',
    },
  })

  const guardarActualizarSector = async (data: CrearEditarSectorType) => {
    await guardarActualizarSectoresPeticion(data)
  }

  // Función para hacer la petición de guardar o actualizar
  const guardarActualizarSectoresPeticion = async (
    sector: CrearEditarSectorType
  ) => {
    try {
      setLoadingModal(true)
      await delay(500)
      //console.log('=========', sector)
      const { id, ...otros } = sector
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/sector2${id ? `/${id}` : ''}`,
        method: id ? 'patch' : 'post',
        body: { ...otros },
      })

      Alerta({
        mensaje: InterpreteMensajes(respuesta),
        variant: 'success',
      })
      accionCorrecta()
    } catch (e) {
      imprimir(`Error al crear o actualizar sector: `, e)
      Alerta({
        mensaje: `${InterpreteMensajes(e)}`,
        variant: 'error',
      })
    } finally {
      setLoadingModal(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(guardarActualizarSector)}>
      <DialogContent dividers>
        <Grid container direction={'column'} justifyContent={'space-evenly'}>
          <Box height={'5px'} />
          <Typography sx={{ fontWeight: '600' }} variant={'subtitle2'}>
            Datos del Sector
          </Typography>
          <Box height={'20px'} />
          <Grid container direction="row" spacing={{ xs: 2, sm: 1, md: 2 }}>
            <Grid item xs={12} sm={12} md={12}>
              <FormInputText
                id={'nombre'}
                name="nombre"
                label="Nombre"
                control={control}
                disabled={loadingModal}
                rules={{ required: 'Este campo es requerido' }}
                InputProps={{
                  style: {
                    textTransform: 'uppercase',
                  },
                }}
              />
            </Grid>

            <Grid item xs={12} sm={12} md={4}>
              <FormInputText
                id="colorPrimario"
                name="colorPrimario"
                label="Color Primario"
                control={control}
                disabled={loadingModal}
                type="color"
                rules={{ required: 'Este campo es requerido' }}
              />
            </Grid>
            <Grid item xs={12} sm={12} md={4}>
              <FormInputText
                id="colorSecundario"
                name="colorSecundario"
                label="Color Secundario"
                control={control}
                disabled={loadingModal}
                type="color"
                rules={{ required: 'Este campo es requerido' }}
              />
            </Grid>
            <Grid item xs={12} sm={12} md={4}>
              <FormInputText
                id="colorTerciario"
                name="colorTerciario"
                label="Color Terciario"
                control={control}
                disabled={loadingModal}
                type="color"
                rules={{ required: 'Este campo es requerido' }}
              />
            </Grid>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions
        sx={{
          my: 1,
          mx: 2,
          justifyContent: {
            lg: 'flex-end',
            md: 'flex-end',
            xs: 'center',
            sm: 'center',
          },
        }}
      >
        <Button
          variant={'outlined'}
          disabled={loadingModal}
          onClick={accionCancelar}
        >
          Cancelar
        </Button>
        <Button variant={'contained'} disabled={loadingModal} type="submit">
          Guardar
        </Button>
      </DialogActions>
    </form>
  )
}
