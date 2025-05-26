import { useForm } from 'react-hook-form'
import { FormInputDropdown } from '../common/components/ui/form'
import { Grid, Box } from '@mui/material'
import { FormInputAutocomplete } from '../common/components/ui/form/FormInputAutocomplete'
import { useEffect } from 'react'

export interface NivelType {
  id: string
  codigo: string
  nombre: string
}

interface EntidadOption {
  key: string
  value: string
  label: string
}

export interface CategoriaNivelType {
  id: string
  codigoMefp: string
  nombre: string
}

export interface FichaType {
  id: string
  nombreFicha: string
}

export interface FiltroType {
  codigoMefp: EntidadOption
  codigoNivel: string
  codigoFicha: string
}

export interface FiltroSectorType {
  defectoCodigoMefp: string
  defectoCogigoNivel: string
  defectoCodigoFicha: string
  nivelesDisponibles: NivelType[]
  entidadesPorNivelDisponibles: CategoriaNivelType[]
  fichasDisponibles: FichaType[]
}

const Sector = ({
  //  defectoCodigoMefp,
  defectoCogigoNivel,
  defectoCodigoFicha,
  nivelesDisponibles,
  entidadesPorNivelDisponibles,
  fichasDisponibles,
}: FiltroSectorType) => {
  const { control, watch } = useForm<FiltroType>({
    defaultValues: {
      codigoMefp: { key: '', value: '', label: '' },
      codigoNivel: defectoCogigoNivel,
      codigoFicha: defectoCodigoFicha,
    },
  })

  const filtroCodigoMefpWatch = watch('codigoMefp')
  const filtroCodigoNivelWatch: string = watch('codigoNivel')
  const filtroCodigoFichaWatch: string = watch('codigoFicha')
  /*
  const debounced = useDebouncedCallback((filtros: FiltroType) => {
    accionCorrecta(filtros)
  }, 1000)
  */
  const haciendoPeticion = (
    filtroCodigoMefpWatch: string,
    filtroCodigoNivelWatch: string,
    filtroCodigoFichaWatch: string
  ) => {
    if (
      filtroCodigoMefpWatch &&
      filtroCodigoNivelWatch &&
      filtroCodigoFichaWatch
    ) {
      console.log(
        `${filtroCodigoNivelWatch} # ${filtroCodigoMefpWatch} # ${filtroCodigoFichaWatch}`
      )
    }
  }

  useEffect(() => {
    haciendoPeticion(
      filtroCodigoMefpWatch.value,
      filtroCodigoNivelWatch,
      filtroCodigoFichaWatch
    )
  }, [filtroCodigoMefpWatch, filtroCodigoNivelWatch, filtroCodigoFichaWatch])

  return (
    <>
      <Box sx={{ p: 2 }}>
        <Grid container spacing={2}>
          <Grid item xs={11} sm={4} md={4}>
            <FormInputDropdown
              id="codigoNivel"
              name="codigoNivel"
              label="Nivel de Gobierno"
              control={control}
              options={nivelesDisponibles.map((nivel) => ({
                key: nivel.id,
                value: nivel.codigo,
                label: nivel.nombre,
              }))}
            />
          </Grid>
          <Grid item xs={11} sm={4} md={4}>
            <FormInputAutocomplete
              id="codigoMefp"
              name="codigoMefp"
              label="Gobierno Autonomo"
              control={control}
              options={entidadesPorNivelDisponibles.map((entidad) => ({
                key: entidad.id,
                value: entidad.codigoMefp,
                label: `${entidad.codigoMefp} - ${entidad.nombre}`,
              }))}
              getOptionLabel={(opcion) => opcion.label}
              renderOption={(opcion) => <>{opcion.label}</>}
              isOptionEqualToValue={(option, value) =>
                option.value === value.value
              }
            />
          </Grid>
          <Grid item xs={11} sm={4} md={4}>
            <FormInputDropdown
              id="codigoFicha"
              name="codigoFicha"
              label="Fichas"
              control={control}
              options={fichasDisponibles.map((ficha) => ({
                key: ficha.id,
                value: ficha.id,
                label: ficha.nombreFicha,
              }))}
            />
          </Grid>
          <Grid item xs={11} sm={4} md={4}>
            {`${filtroCodigoNivelWatch} # ${filtroCodigoMefpWatch.label} # ${filtroCodigoFichaWatch}`}
          </Grid>
        </Grid>
      </Box>
    </>
  )
}

export default Sector