import { useForm } from 'react-hook-form'
import { FormInputDropdown } from '../../../../common/components/ui/form'
import { Grid, Box } from '@mui/material'
import { FormInputAutocomplete } from '../../../../common/components/ui/form/FormInputAutocomplete'
import { useEffect, useState } from 'react'
import {
  SectorType,
  FiltroType,
  PeticionNivelType,
} from '../../types/sectorTypes'
import { EntidadType } from '../../../admin/entidades/types/entidadesCRUDTypes'

export interface FiltroSectorType {
  nivelesDisponibles: PeticionNivelType
  sectoresDisponibles: SectorType[]
  accionCorrecta: (idSector: string, idEntidad: string) => void
}

const FiltroSector = ({
  nivelesDisponibles,
  sectoresDisponibles,
  accionCorrecta,
}: FiltroSectorType) => {
  const [entidades, setEntidades] = useState<EntidadType[]>([])
  const { control, watch, getValues, setValue } = useForm<FiltroType>({
    defaultValues: {
      codigoNivel: nivelesDisponibles[0]?.nombre,
      codigoMefp: null,
    },
  })
  const filtroCodigoNivelWatch: string = watch('codigoNivel')
  const filtroCodigoSectorWatch: string = watch('codigoSector')
  const filtroCodigoMefpWatch: string = watch('codigoMefp.key')
  const valorCodigoNivelGetValues: string = getValues('codigoNivel')

  useEffect(() => {
    const entidadesEncontradas = Object.values(nivelesDisponibles).find(
      (nivel) => nivel.codigo === valorCodigoNivelGetValues
    )
    if (entidadesEncontradas) {
      setEntidades(entidadesEncontradas?.entidades)
    }
    setValue('codigoSector', '')
    setValue('codigoMefp', null)
    accionCorrecta('', '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroCodigoNivelWatch])

  useEffect(() => {
    const codigoMefp = getValues('codigoMefp')
    const codigoSector = getValues('codigoSector')
    if (!codigoMefp || !codigoSector) return
    if (Object.keys(codigoMefp).length > 0) {
      accionCorrecta(codigoSector, codigoMefp.key)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroCodigoSectorWatch, filtroCodigoMefpWatch])

  return (
    <>
      <Box
        sx={{
          padding: 2,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
        }}
      >
        <Grid container spacing={2} justifyContent="center">
          <Grid item xs={11} sm={4} md={3}>
            <FormInputDropdown
              id="CodigoNivel"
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
            <FormInputAutocomplete
              id="CodigoMefp"
              name="codigoMefp"
              label="Gobierno Autonomo"
              control={control}
              options={Object.values(entidades).map((entidad) => ({
                key: entidad.id,
                value: entidad.codigoMefp,
                label: `${entidad.codigoMefp}-${entidad.nombre}`,
              }))}
              getOptionLabel={(opcion) => opcion.label}
              renderOption={(opcion) => <>{opcion.label}</>}
              disabled={!valorCodigoNivelGetValues}
              isOptionEqualToValue={(opcion, valor) =>
                opcion.value === valor.value
              }
            />
          </Grid>
          <Grid item xs={11} sm={4} md={3}>
            <FormInputDropdown
              id="CodigoSector"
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
        </Grid>
      </Box>
    </>
  )
}

export default FiltroSector
