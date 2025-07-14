import { useForm } from 'react-hook-form'
import { FormInputDropdown } from '../../../../common/components/ui/form'
import { Grid, Box } from '@mui/material'
import { FormInputAutocomplete } from '../../../../common/components/ui/form/FormInputAutocomplete'
import { useEffect, useState } from 'react'
import { FiltroType, PeticionNivelType } from '../../types/sectorTypes'
import { EntidadType } from '../../../admin/entidades/types/entidadesCRUDTypes'
import { IconoTooltip } from '../../../../common/components/ui'

interface OptionType {
  key: string
  value: string
  label: string
}

interface FiltroSectorType {
  nivelesDisponibles: PeticionNivelType
  accionCorrecta: (id: string, codigoNivel: string) => void
  enNivelSeleccionado?: (codigoNivel: string) => void
  limpiarFiltros?: () => void
}

const FiltroDatosGenerales = ({
  nivelesDisponibles,
  accionCorrecta,
  enNivelSeleccionado: onNivelSeleccionado,
  limpiarFiltros: onLImpiarFiltros,
}: FiltroSectorType) => {
  const [entidades, setEntidades] = useState<EntidadType[]>([])

  const { control, watch, getValues, reset, setValue } = useForm<FiltroType>({
    defaultValues: {
      codigoNivel:
        nivelesDisponibles?.[Object.keys(nivelesDisponibles)[0]]?.codigo || '',
      codigoMefp: null,
    },
  })

  const filtroCodigoNivelWatch: string = watch('codigoNivel')
  const filtroCodigoMefpWatch: string = watch('codigoMefp.value')
  const valorCodigoNivelGetValues: string = getValues('codigoNivel')

  const limpiarFiltros = () => {
    reset({
      codigoNivel: '',
      codigoMefp: null,
    })
    if (onLImpiarFiltros) onLImpiarFiltros()
  }

  useEffect(() => {
    const entidadesEncontradas = Object.values(nivelesDisponibles).find(
      (nivel) => nivel.codigo === valorCodigoNivelGetValues
    )
    if (entidadesEncontradas) {
      setEntidades(entidadesEncontradas.entidades)
    } else {
      setEntidades([])
    }
    if (onNivelSeleccionado) {
      onNivelSeleccionado(valorCodigoNivelGetValues)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroCodigoNivelWatch])

  useEffect(() => {
    const codigoMefp = getValues('codigoMefp') as OptionType | null
    if (codigoMefp && codigoMefp.value) {
      accionCorrecta(codigoMefp.value, filtroCodigoNivelWatch)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroCodigoMefpWatch])

  return (
    <Box
      sx={{
        padding: 0.5,
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
      }}
    >
      <Grid container spacing={1} justifyContent="center">
        <Grid item xs={11} sm={4} md={3}>
          <FormInputDropdown
            id="codigoNivel"
            name="codigoNivel"
            label="Nivel Gobierno Autonomo"
            control={control}
            options={Object.values(nivelesDisponibles).map((nivel) => ({
              key: nivel.codigo,
              value: nivel.codigo,
              label: nivel.nombre,
            }))}
          />
        </Grid>

        <Grid item xs={11} sm={4} md={3}>
          <FormInputAutocomplete
            id="codigoMefp"
            name="codigoMefp"
            label="Nombre del Gobierno Autonomo"
            control={control}
            options={Object.values(entidades)
              .sort((a, b) => a.codigoMefp.localeCompare(b.codigoMefp))
              .map((entidad, index) => ({
                key: `- ${index}-${entidad.codigoMefp} `,
                value: entidad.codigoMefp,
                label: `${entidad.codigoMefp} - ${entidad.nombre}`,
              }))}
            getOptionLabel={(opcion) => opcion.label}
            renderOption={(opcion) => opcion.label}
            disabled={!valorCodigoNivelGetValues}
            isOptionEqualToValue={(opcion, valor) =>
              opcion.value === valor.value
            }
            onChange={(keys) => {
              const seleccion = keys as OptionType | null
              if (seleccion && typeof seleccion.value === 'string') {
                accionCorrecta(seleccion.value, filtroCodigoNivelWatch)
                setValue('codigoMefp', seleccion)
              }
            }}
          />
        </Grid>

        <Grid item xs={11} sm={4} md={3} mt={3}>
          <IconoTooltip
            color="warning"
            titulo="Limpiar Filtros"
            icono="delete_forever"
            accion={limpiarFiltros}
            name="Limpiar Filtros"
            id="limpiaFiltrosDatosGenerales"
          />
        </Grid>
      </Grid>
    </Box>
  )
}

export default FiltroDatosGenerales
