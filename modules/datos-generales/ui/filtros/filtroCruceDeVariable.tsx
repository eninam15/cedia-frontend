import { useForm } from 'react-hook-form'
import { FormInputDropdown } from '../../../../common/components/ui/form'
import { Grid, Box } from '@mui/material'
import { useEffect, useState } from 'react'
import { PeticionNivelType, SectorType } from '../../types/sectorTypes'

export interface FiltroSectorType {
  nivelesDisponibles: PeticionNivelType
  sectoresDisponibles: SectorType[]
  accionCorrecta: (
    sectorA: string,
    sectorB: string,
    repedido: boolean,
    codigoNivel: string
  ) => void
  limpiar: () => void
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
  limpiar,
}: FiltroSectorType) => {
  const { control, watch, getValues, setValue } =
    useForm<FiltroCruceDeVariableType>({
      defaultValues: {
        codigoNivel: '',
        codigoSectorB: '',
        codigoSectorA: '',
      },
    })

  const [seActivoA, setSeActivoA] = useState<boolean>(false)

  const filtroSectorWatchA = watch('codigoSectorA')
  const filtroSectorWatchB: string = watch('codigoSectorB')
  const sectorSeleccionadoA: string = getValues('codigoSectorA')
  const sectorSeleccionadoB: string = getValues('codigoSectorB')
  const nivelSeleccionado: string = getValues('codigoNivel')
  const nivelSelecciondoWatch: string = watch('codigoNivel')

  useEffect(() => {
    if (nivelSeleccionado) {
      setValue('codigoSectorA', '')
      setValue('codigoSectorB', '')
      limpiar()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nivelSelecciondoWatch])

  useEffect(() => {
    if (sectorSeleccionadoA) {
      setSeActivoA(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroSectorWatchA])

  useEffect(() => {
    if (seActivoA && sectorSeleccionadoB) {
      const esIgual = sectorSeleccionadoA === sectorSeleccionadoB
      accionCorrecta(
        sectorSeleccionadoA,
        sectorSeleccionadoB,
        esIgual,
        nivelSeleccionado
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroSectorWatchB])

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
        <Grid
          container
          spacing={2}
          justifyContent="center"
          alignContent="center"
        >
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
              disabled={!nivelSeleccionado}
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
              disabled={!sectorSeleccionadoA}
            />
          </Grid>
        </Grid>
      </Box>
    </>
  )
}

export default FiltroCruceDeVariable
