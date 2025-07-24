import { useState } from 'react'
import { useAlerts, useSession } from '../../../../common/hooks'
import {
  CrearEditarEntidadType2,
  DepartamentoType,
  NivelType,
} from '../types/entidadesCRUDTypes'
import { useForm } from 'react-hook-form'
import { Button, DialogActions, DialogContent, Grid } from '@mui/material'
import {
  FormInputDropdown,
  FormInputText,
} from '../../../../common/components/ui/form'
import { delay, InterpreteMensajes } from '../../../../common/utils'
import { Constantes } from '../../../../config'
import { imprimir } from '../../../../common/utils/imprimir'
import FormInputFile from '../../../../common/components/ui/form/FormInputFile'
import { FormDatoGeneral } from './FormDatoGeneral'

export interface ModalEntidadType {
  entidad?: CrearEditarEntidadType2 | undefined | null
  nivelesData: NivelType[]
  departamentosData: DepartamentoType[]
  accionCorrecta: () => void
  accionCancelar: () => void
}

export const ModalEntidad = ({
  entidad,
  nivelesData,
  departamentosData,
  accionCorrecta,
  accionCancelar,
}: ModalEntidadType) => {
  const [loadingModal, setLoadingModal] = useState<boolean>(false)
  const { Alerta } = useAlerts()
  const { sesionPeticion } = useSession()

  const { handleSubmit, control, getValues } = useForm<CrearEditarEntidadType2>(
    {
      defaultValues: {
        id: entidad?.id,
        codigoMefp: entidad?.codigoMefp,
        codigoDepartamento: departamentosData.find(
          (departamento) => departamento.codigo === entidad?.codigoDepartamento
        )?.codigo,
        nombre: entidad?.nombre,
        codigoNivel: nivelesData.find(
          (nivel) => nivel.codigo === entidad?.codigoNivel
        )?.codigo,
        poblacionActual: entidad?.poblacionActual,
        poblacionAnterior: entidad?.poblacionAnterior,
        normaBasica: entidad?.normaBasica,
        coordenadas: entidad?.coordenadas,
        datosGenerales: entidad?.datosGenerales ?? [],
      },
    }
  )

  const guardarActualizarEntidad = async (data: CrearEditarEntidadType2) => {
    const formData = new FormData()
    // formData.append('id', data.id || '')
    formData.append('nombre', data.nombre)
    formData.append('codigoMefp', data.codigoMefp)
    formData.append('codigoDepartamento', data.codigoDepartamento)
    formData.append('codigoNivel', data.codigoNivel)
    formData.append('poblacionActual', data.poblacionActual?.toString())
    formData.append('poblacionAnterior', data.poblacionAnterior?.toString())
    formData.append('normaBasica', data.normaBasica)
    if (data.coordenadas?.length > 0) {
      formData.append('coordenadas', data.coordenadas[0])
    }
    await guardarActualizarEntidadPeticion(formData)
  }

  const guardarActualizarEntidadPeticion = async (entidad: FormData) => {
    try {
      const id = getValues('id')
      setLoadingModal(true)
      await delay(1000)
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/entidad2${id ? `/${id}` : ''}`,
        method: !!id ? 'patch' : 'post',
        body: entidad,
      })
      Alerta({
        mensaje: InterpreteMensajes(respuesta),
        variant: 'success',
      })
      accionCorrecta()
    } catch (e) {
      imprimir(`Error al crear o actualizar entidad: `, e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      setLoadingModal(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(guardarActualizarEntidad)}>
      <DialogContent dividers>
        <Grid container spacing={{ xs: 2, sm: 1, md: 2 }}>
          <Grid item xs={12} sm={12} md={6}>
            <FormInputDropdown
              id="codigoNivel"
              name="codigoNivel"
              control={control}
              label="Nivel de Gobierno"
              disabled={loadingModal}
              options={nivelesData.map((nivel) => ({
                key: nivel.id,
                value: nivel.codigo,
                label: nivel.nombre,
              }))}
              rules={{ required: 'Este campo es requerido' }}
            />
          </Grid>
          <Grid item xs={12} sm={12} md={6}>
            <FormInputDropdown
              id="codigoDepartamento"
              name="codigoDepartamento"
              control={control}
              label="Departamento"
              options={departamentosData.map((dpto) => ({
                key: dpto.id,
                value: dpto.codigo,
                label: dpto.nombre,
              }))}
            />
          </Grid>
          <Grid item xs={12} sm={12} md={12}>
            <FormInputText
              id="nombre"
              control={control}
              name="nombre"
              label="Nombre"
              rules={{ required: 'Este campo es requerido' }}
            />
          </Grid>
          <Grid item xs={12} sm={12} md={4}>
            <FormInputText
              id="codigoMefp"
              control={control}
              name="codigoMefp"
              label="Codigo MEFP"
              type="number"
              rules={{
                required: 'Este campo es requerido',
                min: {
                  value: 1,
                  message: 'Como mínimo debe introducir un número mayor a cero',
                },
              }}
            />
          </Grid>

          <Grid item xs={12} sm={12} md={4}>
            <FormInputText
              id="poblacionAnterior"
              name="poblacionAnterior"
              control={control}
              label="Población Anterior"
              type="number"
            />
          </Grid>
          <Grid item xs={12} sm={12} md={4}>
            <FormInputText
              id="poblacionActual"
              name="poblacionActual"
              control={control}
              label="Población Actual"
              type="number"
            />
          </Grid>
          <Grid item xs={12} sm={12} md={12}>
            {/*TODO: POSIBLE CAMBIO A FORM INPUT FILE*/}
            <FormInputText
              id="normaBasica"
              name="normaBasica"
              control={control}
              label="Norma Básica"
            />
          </Grid>
          <Grid item xs={12} sm={12} md={12}>
            <FormInputFile
              id="coordenadas"
              name="coordenadas"
              control={control}
              label="Coordenadas"
            />
          </Grid>
          <Grid item xs={12} sm={12} md={12}>
            {/* <Fdatogeneral
              id={''}
              control={control}
              name={'id'}
              label={'Datos Generales'}
              accionCorrecta={function (): void {
                throw new Error('Function not implemented.')
              }}
              accionCancelar={function (): void {
                throw new Error('Function not implemented.')
              }}
            /> */}
            <FormDatoGeneral
              control={control}
              name="datosGenerales"
              label="Datos Generales"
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
