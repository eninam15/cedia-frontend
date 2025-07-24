import {
  ArrayPath,
  Control,
  FieldArray,
  FieldPath,
  FieldValues,
  useFieldArray,
} from 'react-hook-form'
import { Box, Grid, Typography } from '@mui/material'
import { Variant } from '@mui/material/styles/createTypography'
import { IconoTooltip } from '../../../../common/components/ui'
import { FormInputText } from '../../../../common/components/ui/form'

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

  const agregarDatoGeneral = () => {
    let c = 0
    append({
      // id: crypto.randomUUID(),
      id: `field-${c++}`,
      nombre: '',
      valor: '',
    } as unknown as FieldArray<TFormValues, ArrayPath<TFormValues>>)
  }
  //datosGenerales: entidad.datoGenerales
  // -> tipo Array<DatoGeneralType>
  // export interface DatoGeneralType
  // { nombre: String, valor: String}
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
          icono="add"
          accion={agregarDatoGeneral}
          name="Agrega datos generales a la entidad"
          id="agregarDatosGeneralesDesdeEntidad"
        />
      </Box>
      {fields.length === 0 && (
        <Typography mb={2}>Haz click en + para agregar uno.</Typography>
      )}
      {fields.map((campo, i) => (
        <Box
          key={campo.id}
          border="1px solid #ccc"
          borderRadius={2}
          p={2}
          mb={2}
        >
          <Box display="flex" gap={2} flexWrap="wrap">
            <Grid item xs={12} sm={12} md={5}>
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
            <Grid item xs={12} sm={12} md={5}>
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
            <Grid item xs={12} sm={12} md={1} mt={3}>
              <IconoTooltip
                color="secondary"
                titulo="Eliminar Dato General"
                icono="close"
                accion={() => {
                  remove(i)
                }}
                name="Elimina el dato general"
                id="Eliminar dato general desde el form"
              />
            </Grid>
          </Box>
        </Box>
      ))}
    </Box>
  )
}
