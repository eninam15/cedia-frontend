import { useState } from 'react'
import { subirAutoridadArchivoType } from '../types/entidadesCRUDTypes'
import { useAlerts, useSession } from '../../../../common/hooks'
import { useForm } from 'react-hook-form'
import { imprimir } from '../../../../common/utils/imprimir'
import { delay, InterpreteMensajes } from '../../../../common/utils'
import { Constantes } from '../../../../config'
import { Button, DialogActions, DialogContent, Grid } from '@mui/material'
import FormInputFile from '../../../../common/components/ui/form/FormInputFile'

export interface ModalCargarAutoridadesExcelType {
  autoridad?: subirAutoridadArchivoType | null
  accionCorrecta: () => void
  accionCancelar: () => void
}

export const ModalCargarAutoridadesExcel = ({
  autoridad,
  accionCorrecta,
  accionCancelar,
}: ModalCargarAutoridadesExcelType) => {
  const [cargarModal, setCargarModal] = useState<boolean>(false)
  const { Alerta } = useAlerts()
  const { sesionPeticion } = useSession()

  const { handleSubmit, control, watch } = useForm<subirAutoridadArchivoType>({
    defaultValues: { archivo: autoridad?.archivo },
  })

  const archivoSeleccionado = watch('archivo')

  const guardarActualizarAutoridad = async () => {
    const archivo = archivoSeleccionado
    if (!archivo) {
      Alerta({
        mensaje: 'Debe seleccionar un archivo Excel',
        variant: 'warning',
      })
    } else {
      const formulario = new FormData()
      formulario.append('archivo', archivo[0])

      await guardarActualizarAutoridadPeticion(formulario)
    }
  }

  const guardarActualizarAutoridadPeticion = async (autoridad: FormData) => {
    try {
      setCargarModal(true)
      await delay(500)
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/entidad2/cargarAutoridadesMedianteArchivoExcel`,
        method: 'post',
        body: autoridad,
      })
      Alerta({ mensaje: InterpreteMensajes(respuesta), variant: 'success' })
      accionCorrecta()
    } catch (error) {
      imprimir(`Error al crear las autoridades desde el archivo`, error)
      Alerta({ mensaje: InterpreteMensajes(error), variant: 'error' })
    } finally {
      setCargarModal(false)
    }
  }
  return (
    <form onSubmit={handleSubmit(guardarActualizarAutoridad)}>
      <DialogContent dividers>
        <Grid container spacing={{ xs: 2, sm: 1, md: 2 }}>
          <Grid item xs={12} sm={12} md={12}>
            <FormInputFile
              id="archivo"
              name="archivo"
              control={control}
              label="Carguelas autoridades a mostrar desde Excel"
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
          disabled={cargarModal}
          onClick={accionCancelar}
        >
          Cancelar
        </Button>
        <Button variant="contained" disabled={cargarModal} type="submit">
          Enviar
        </Button>
      </DialogActions>
    </form>
  )
}
