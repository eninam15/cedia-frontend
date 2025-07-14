import { useForm } from 'react-hook-form'
import { FormInputDropdown } from '../../../../common/components/ui/form'
import { Grid, Box } from '@mui/material'
import { useEffect, useState } from 'react'
import {
  FiltroType,
  PeticionNivelType,
  SectorMapaType,
} from '../../types/sectorTypes'
import { EntidadType } from '../../../admin/entidades/types/entidadesCRUDTypes'
import { IconoTooltip } from '../../../../common/components/ui'

export interface FiltroGeoreferenciaDeVariables {
  nivelesDisponibles: PeticionNivelType
  sectoresDisponibles: SectorMapaType[]
  accionCorrecta: (
    idSector: string,
    idEntidad: string | null,
    codigoNivel: string
  ) => void
  onLimpiarFiltros?: () => void
}

const FiltroGeoreferenciaDeVariables = ({
  nivelesDisponibles,
  sectoresDisponibles,
  accionCorrecta,
  onLimpiarFiltros: onLimpiarFiltros,
}: FiltroGeoreferenciaDeVariables) => {
  const [entidades, setEntidades] = useState<EntidadType[]>([])
  const { control, watch, reset, getValues, setValue } = useForm<FiltroType>({
    defaultValues: {
      codigoNivel: nivelesDisponibles[0]?.codigo || '',
      codigoMefp: null,
    },
  })

  const filtroCodigoNivelWatch: string = watch('codigoNivel')
  const filtroCodigoSectorWatch: string = watch('codigoSector')
  const codigoNivelActual: string = getValues('codigoNivel')

  const limpiarFiltros = () => {
    reset({
      codigoNivel: '',
      codigoSector: '',
    })
    if (onLimpiarFiltros) onLimpiarFiltros()
  }

  useEffect(() => {
    const entidadesEncontradas = Object.values(nivelesDisponibles).find(
      (nivel) => nivel.codigo === codigoNivelActual
    )
    if (entidadesEncontradas) {
      setEntidades(entidadesEncontradas.entidades)
    } else {
      setEntidades([])
    }
    setValue('codigoSector', '')
    accionCorrecta('', null, codigoNivelActual)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroCodigoNivelWatch])

  useEffect(() => {
    const codigoSector = getValues('codigoSector')
    const codigoMefp = getValues('codigoMefp')
    const codigoNivel = getValues('codigoNivel')

    if (codigoSector && codigoMefp?.key) {
      accionCorrecta(codigoSector, codigoMefp.key, codigoNivel)
    } else if (codigoSector && !codigoMefp) {
      accionCorrecta(codigoSector, null, codigoNivel)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroCodigoSectorWatch])

  return (
    <Box
      sx={{
        padding: 0,
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
      }}
    >
      <Grid container spacing={2} justifyContent="center">
        <Grid item xs={11} sm={4} md={3}>
          <FormInputDropdown
            id="codigoNivel"
            name="codigoNivel"
            label="Nivel de Gobierno"
            control={control}
            options={Object.values(nivelesDisponibles).map((nivel) => ({
              key: nivel.codigo,
              value: nivel.codigo,
              label: nivel.nombre,
            }))}
          />
        </Grid>
        <Grid item xs={11} sm={4} md={3}>
          <FormInputDropdown
            id="codigoSector"
            name="codigoSector"
            label="Sectores"
            control={control}
            options={sectoresDisponibles.map((sector) => ({
              key: sector.id,
              value: sector.id,
              label: sector.nombre,
            }))}
          />
        </Grid>
        <Grid item xs={11} sm={4} md={3} mt={3}>
          <IconoTooltip
            color="warning"
            titulo="Limpiar Filtros"
            icono="cleaning_services"
            accion={limpiarFiltros}
            name="Limpiar Filtros"
            id="limpiaFiltrosDatosGenerales"
          />
        </Grid>
      </Grid>
    </Box>
  )
}

export default FiltroGeoreferenciaDeVariables
