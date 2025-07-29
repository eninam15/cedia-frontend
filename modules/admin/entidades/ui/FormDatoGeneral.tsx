import {
  ArrayPath,
  Control,
  FieldArray,
  FieldPath,
  FieldValues,
  useFieldArray,
} from 'react-hook-form'
import { Box, Grid, Stack, Typography } from '@mui/material'
import { Variant } from '@mui/material/styles/createTypography'
import { IconoTooltip } from '../../../../common/components/ui'
import { FormInputText } from '../../../../common/components/ui/form'
import { InterpreteMensajes } from '../../../../common/utils'
import { useAlerts, useSession } from '../../../../common/hooks'
import { Constantes } from '../../../../config'
import { imprimir } from '../../../../common/utils/imprimir'

type FormDatoGeneralType<TFormValues extends FieldValues> = {
  control: Control<TFormValues>
  name: ArrayPath<TFormValues>
  label: string
  labelVariant?: Variant
}

export const FormDatoGeneral = <TFormValues extends FieldValues>({
  control,
  name,
  label,
  labelVariant = 'subtitle2',
}: FormDatoGeneralType<TFormValues>) => {
  const { fields, append, remove } = useFieldArray<
    TFormValues,
    ArrayPath<TFormValues>
  >({
    control,
    name,
    keyName: 'id',
  })
  const { Alerta } = useAlerts()
  const { sesionPeticion } = useSession()

  const agregarDatoGeneral = () => {
    let c = 0
    append({
      id: `field-${c++}`,
      nombre: '',
      valor: '',
    } as FieldArray<TFormValues, ArrayPath<TFormValues>>)
  }
  //datosGenerales: entidad.datoGenerales
  // -> tipo Array<DatoGeneralType>
  // export interface DatoGeneralType
  // { nombre: String, valor: String}

  const recuperarDatosGeneralesDeLaEntidad = async () => {
    try {
      const id = 'id'
      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/datosGenerales2/datos-generales`,
        method: !!id ? 'patch' : 'post',
      })
      Alerta({ mensaje: InterpreteMensajes(respuesta), variant: 'success' })
    } catch (error) {
      imprimir(`Error al crear o actualizar el Dato General: `, error)
      Alerta({ mensaje: InterpreteMensajes(error), variant: 'error' })
    }
  }

  return (
    <Box>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <strong> {label}</strong>
        <IconoTooltip
          color="primary"
          titulo="Agregar datos generales"
          icono="add_circle"
          accion={agregarDatoGeneral}
          name="Agrega datos generales a la entidad"
          id="agregarDatosGeneralesDesdeEntidad"
        />
      </Box>
      <Stack direction={'column'}>
        {fields.length === 0 && (
          <Typography mb={2}>Haz click en + para agregar uno.</Typography>
        )}
        {fields.map((campo, i) => (
          <Box
            key={campo.id}
            border="1px solid #ccc"
            sx={{
              borderRadius: 3,
              pl: 2,
              pr: 1,
              pb: 2,
              pt: 2,
              mt: 1,
            }}
          >
            <Box display="flex" gap={2}>
              <Grid item xs={5} sm={8} md={5}>
                <FormInputText
                  id=""
                  name={`${name}.${i}.nombre` as FieldPath<TFormValues>}
                  control={control}
                  label="Nombre"
                  variant="outlined"
                  labelVariant={labelVariant}
                  clearable
                />
              </Grid>
              <Grid item xs={5} sm={8} md={5}>
                <FormInputText
                  id=""
                  name={`${name}.${i}.valor` as FieldPath<TFormValues>}
                  control={control}
                  label="Valor"
                  variant="outlined"
                  labelVariant={labelVariant}
                  clearable
                />
              </Grid>
              <Grid item xs={1} sm={1} md={1} mt={3} mr={1}>
                <IconoTooltip
                  color="secondary"
                  titulo="Eliminar Dato General"
                  icono="cancel"
                  accion={() => {
                    remove(i)
                  }}
                  name="Elimina el dato general"
                  id={`id-quitar-dato-general-${i}`}
                />
              </Grid>
            </Box>
          </Box>
        ))}
      </Stack>
    </Box>
  )
}
