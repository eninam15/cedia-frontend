import { useForm } from 'react-hook-form'
import { FormInputDropdown } from '../../../common/components/ui/form'
import { Grid, Box, Icon } from '@mui/material'
import { useEffect, useState } from 'react'
import { SectorType, PeticionNivelType } from '../types/sectorTypes'
import { Icono } from '../../../common/components/ui'

export interface FiltroSectorType {
  nivelesDisponibles: PeticionNivelType
  sectoresDisponibles: SectorType[]
  accionCorrecta: (
    sectorA: string,
    sectorB: string,
    repedido: boolean,
    codigoNivel: string
  ) => void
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
  const { control, watch, getValues, setValue } =
    useForm<FiltroCruceDeVariableType>({
      defaultValues: {
        codigoNivel: '',
        codigoSectorB: '',
        codigoSectorA: '',
      },
    })

  const filtroSectorWatchA: string = watch('codigoSectorA')
  const filtroSectorWatchB: string = watch('codigoSectorB')
  const sectorSeleccionadoA: string = getValues('codigoSectorA')
  const sectorSeleccionadoB: string = getValues('codigoSectorB')
  const nivelSeleccionado: string = getValues('codigoNivel')

  useEffect(() => {
    if (sectorSeleccionadoA && sectorSeleccionadoB) {
      accionCorrecta(
        sectorSeleccionadoA,
        sectorSeleccionadoB,
        sectorSeleccionadoA === sectorSeleccionadoB ? true : false,
        nivelSeleccionado
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroSectorWatchA, filtroSectorWatchB])

  useEffect(() => {
    if (nivelSeleccionado) {
      setValue('codigoSectorA', '')
      setValue('codigoSectorB', '')
      accionCorrecta('', '', false, '')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nivelSeleccionado])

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
