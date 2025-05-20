import { useDebouncedCallback } from 'use-debounce'
import { DepartamentoType, NivelType } from '../types/entidadesCRUDTypes'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Grid } from '@mui/material'
import {
  FormInputDropdownMultiple,
  FormInputText,
} from '../../../../common/components/ui/form'

interface FiltroType {
  codigoMefp: string
  nombre: string
  codigoNivel: Array<string>
  codigoDepartamento: Array<string>
}

interface FiltroEntidadesType {
  nivelesDisponibles: NivelType[]
  departamentosDisponibles: DepartamentoType[]
  filtroCodigoMefp: string
  filtroNombre: string
  filtroNivel: Array<string>
  filtroDepartamento: Array<string>
  accionCorrecta: (filtros: FiltroType) => void
}
export const FiltroEntidades = ({
  nivelesDisponibles,
  departamentosDisponibles,
  filtroCodigoMefp,
  filtroNombre,
  filtroNivel,
  filtroDepartamento,
  accionCorrecta,
}: FiltroEntidadesType) => {
  const { control, watch } = useForm<FiltroType>({
    defaultValues: {
      codigoMefp: filtroCodigoMefp,
      nombre: filtroNombre,
      codigoNivel: filtroNivel,
      codigoDepartamento: filtroDepartamento,
    },
  })

  const filtroCodigoMefpWatch: string = watch('codigoMefp')
  const filtroNombreWatch: string = watch('nombre')
  const filtroNivelWatch: Array<string> = watch('codigoNivel')
  const filtroDepartamentoWatch: Array<string> = watch('codigoDepartamento')

  const debounced = useDebouncedCallback((filtros: FiltroType) => {
    accionCorrecta(filtros)
  }, 1000)

  const actualizacionFiltros = (filtros: FiltroType) => {
    debounced(filtros)
  }

  useEffect(() => {
    actualizacionFiltros({
      codigoMefp: filtroCodigoMefpWatch,
      nombre: filtroNombreWatch,
      codigoNivel: filtroNivelWatch,
      codigoDepartamento: filtroDepartamentoWatch,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    filtroCodigoMefpWatch,
    filtroNombreWatch,
    filtroNivelWatch,
    filtroDepartamentoWatch,
  ])

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={3}>
        <FormInputDropdownMultiple
          id="codigoNivel"
          name="codigoNivel"
          label="Nivel"
          control={control}
          options={nivelesDisponibles.map((nivel) => ({
            key: nivel.id,
            value: nivel.codigo,
            label: nivel.nombre,
          }))}
          bgcolor="background.paper"
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <FormInputDropdownMultiple
          id="codigoDepartamento"
          name="codigoDepartamento"
          label="Departamento"
          control={control}
          options={departamentosDisponibles.map((dpto) => ({
            key: dpto.id,
            value: dpto.codigo,
            label: dpto.nombre,
          }))}
          bgcolor="background.paper"
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <FormInputText
          id="codigoMefp"
          name="codigoMefp"
          label="Código MEFP"
          control={control}
          bgcolor="background.paper"
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <FormInputText
          id="nombre"
          name="nombre"
          label="Nombre"
          control={control}
          bgcolor="background.paper"
        />
      </Grid>
    </Grid>
  )
}
