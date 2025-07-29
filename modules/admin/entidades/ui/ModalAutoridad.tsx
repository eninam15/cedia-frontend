import { useState } from 'react'
import { CrearEditarAutoridadType } from '../types/entidadesCRUDTypes'
import { useAlerts, useSession } from '../../../../common/hooks'
import { useForm } from 'react-hook-form'
import { imprimir } from '../../../../common/utils/imprimir'
import { delay, InterpreteMensajes } from '../../../../common/utils'
import { Constantes } from '../../../../config'
import { Button, DialogActions, DialogContent, Grid } from '@mui/material'
import {
  FormInputDropdown,
  FormInputText,
} from '../../../../common/components/ui/form'

interface ModalAutoridadType {
  autoridad?: CrearEditarAutoridadType | null
  accionCorrecta: () => void
  accionCancelar: () => void
}
export const ModalAutoridad = ({
  autoridad,
  accionCorrecta,
  accionCancelar,
}: ModalAutoridadType) => {
  const [loadingModal, setLoadingModal] = useState<boolean>(false)
  const { Alerta } = useAlerts()
  const { sesionPeticion } = useSession()

  const { handleSubmit, control, getValues } =
    useForm<CrearEditarAutoridadType>({
      defaultValues: {
        id: autoridad?.id,
        nombre: autoridad?.nombre,
        cargo: autoridad?.cargo,
        sexo: autoridad?.sexo,
        organizacionPolitica: autoridad?.organizacionPolitica,
        votacion: autoridad?.votacion,
        idEntidad: autoridad?.idEntidad,
        tipo: autoridad?.tipo,
      },
    })

  const guardarActualizarAutoridad = async (
    autoridad: CrearEditarAutoridadType
  ) => {
    const formulario = new FormData()
    formulario.append('nombre', autoridad.nombre)
    formulario.append('cargo', autoridad.cargo)
    formulario.append('sexo', autoridad.sexo)
    formulario.append('organizacionPolitica', autoridad.organizacionPolitica)
    formulario.append('votacion', autoridad.votacion)
    formulario.append('idEntidad', autoridad.idEntidad)
    formulario.append('tipo', autoridad.tipo)
    await guardarActualizarAutoridadPeticion(formulario)
  }

  const guardarActualizarAutoridadPeticion = async (autoridad: FormData) => {
    try {
      const id = getValues('id')
      setLoadingModal(true)
      await delay(1000)
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/entidad2/autoridad/${id ? `/${id}` : ''}`,
        method: !!id ? 'patch' : 'post',
        body: autoridad,
      })
      Alerta({ mensaje: InterpreteMensajes(respuesta), variant: 'success' })
      accionCorrecta()
    } catch (error) {
      imprimir(`Error al crear o actualizar la autoridad`, error)
      Alerta({ mensaje: InterpreteMensajes(error), variant: 'error' })
    } finally {
      setLoadingModal(false)
    }
  }
  return (
    <form onSubmit={handleSubmit(guardarActualizarAutoridad)}>
      <DialogContent dividers>
        <Grid container spacing={{ xs: 2, sm: 1, md: 2 }}>
          <Grid item xs={12} sm={12} md={12}>
            <FormInputText
              id="nombre"
              control={control}
              name="nombre"
              label="Nombre"
              rules={{ required: 'Este campo es requerido' }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <FormInputText
              id="cargo"
              control={control}
              name="cargo"
              label="Cargo"
              rules={{ required: 'Este campo es requerido' }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <FormInputText
              id="organizacionPolitica"
              control={control}
              name="organizacionPolitica"
              label="Organizacion Politica"
              rules={{ required: 'Este campo es requerido' }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <FormInputText
              id="votacion"
              control={control}
              name="votacion"
              label="Votacion"
              rules={{ required: 'Este campo es requerido' }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <FormInputDropdown
              id="sexo"
              control={control}
              name="sexo"
              label="Sexo"
              options={[]}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <FormInputText
              id="tipo"
              control={control}
              name="tipo"
              label="Tipo"
              rules={{ required: 'Este campo es requerido' }}
            />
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
          variant="outlined"
          disabled={loadingModal}
          onClick={accionCancelar}
        >
          Cancelar
        </Button>
        <Button variant="contained" disabled={loadingModal} type="submit">
          Guardar
        </Button>
      </DialogActions>
    </form>
  )
}
