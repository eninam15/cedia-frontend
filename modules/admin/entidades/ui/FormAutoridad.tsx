import { Control, FieldPath, FieldValues } from 'react-hook-form'

type FormAutoridadProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  control: Control<TFieldValues>
  name: TName
  label: string
  labelVariant: string
}

export const FormAutoridad = <
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  labelVariant = 'subtitle2',
}: FormAutoridadProps<TFieldValues, TName>) => {}
