import { useForm } from 'react-hook-form'
import { FormInputDropdown } from '../../../common/components/ui/form'
import { Grid, Box } from '@mui/material'
import { FormInputAutocomplete } from '../../../common/components/ui/form/FormInputAutocomplete'
import { useEffect, useState } from 'react'
import {
  SectorType,
  PeticionNivelType,
} from '../types/sectorTypes'
import { EntidadType } from '../../admin/entidades/types/entidadesCRUDTypes'

export interface FiltroSectorType {
  nivelesDisponibles: PeticionNivelType
  sectoresDisponibles: SectorType[]
  accionCorrecta: (id: string, codigoMefpA: string, codigoMefpB: string) => void
}

export interface FiltroCruceDeVariableType {
  codigoNivel: string
  codigoSectorA: string
  codigoSectorB: string
}

export interface Filtro {
  id: string
  nombre: string
}

const FiltroCruceDeVariable = ({
  nivelesDisponibles,
  sectoresDisponibles,
  accionCorrecta,
}: FiltroSectorType) => {
  const [entidades, setEntidades] = useState<EntidadType[]>([])
  const [estadoEntidades, setEstadoEntidades] = useState<boolean>(true)
  const { control, watch, getValues, setValue } =
    useForm<FiltroCruceDeVariableType>({
      defaultValues: {
        // codigoNivel: nivelesDisponibles[0]?.nombre,
        codigoNivel: '',
        codigoSectorB: '',
        codigoSectorA: ''
      },
    })

  const filtroCodigoNivelWatch: string = watch('codigoNivel')
  const valorCodigoNivelGetValues: string = getValues('codigoNivel')

  useEffect(() => {
    const codigoNivel = valorCodigoNivelGetValues
    const entidadesEncontradas = Object.values(nivelesDisponibles).find(
      (nivel) => nivel.codigo === valorCodigoNivelGetValues
    )
    if (entidadesEncontradas) {
      setEntidades(entidadesEncontradas?.entidades)
    }
    setEstadoEntidades(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroCodigoNivelWatch])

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
          <Grid item xs={11} sm={4} md={2}>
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
          <Grid item xs={11} sm={4} md={2}>
            <FormInputDropdown
              id="CodigoSectorA"
              name="codigoSectorA"
              label="Sector A"
              control={control}
              options={sectoresDisponibles.map((sector) => ({
                key: sector.id,
                value: sector.id,
                label: sector.nombre,
              }))}
            />
          </Grid>
          <Grid item xs={11} sm={4} md={2}>
            <FormInputDropdown
              id="CodigoSector"
              name="codigoSectorB"
              label="Sector B"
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

export default FiltroCruceDeVariable
