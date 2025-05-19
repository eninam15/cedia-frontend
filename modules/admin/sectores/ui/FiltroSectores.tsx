import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Box, Grid } from '@mui/material'
import { FormInputText } from '../../../../common/components/ui/form'
import { useDebouncedCallback } from 'use-debounce'

export interface FiltroType {
  sector: string
}

export interface FiltroModalSectorType {
  filtroSector: string
  accionCorrecta: (filtros: FiltroType) => void
  accionCerrar: () => void
}

export const FiltroSectores = ({
  filtroSector,
  accionCorrecta,
}: FiltroModalSectorType) => {
  const { control, watch } = useForm<FiltroType>({
    defaultValues: {
      sector: filtroSector,
    },
  })

  const filtroSectorWatch = watch('sector')

  const debounced = useDebouncedCallback((filtros: FiltroType) => {
    accionCorrecta(filtros)
  }, 1000)

  const actualizacionFiltro = (filtros: FiltroType) => {
    debounced(filtros)
  }

  useEffect(() => {
    actualizacionFiltro({
      sector: filtroSectorWatch,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroSectorWatch])

  return (
    <Box sx={{ pl: 1, pr: 1, pt: 1 }}>
      <Grid container direction="row" spacing={{ xs: 2, sm: 1, md: 2 }}>
        <Grid item xs={12} sm={12} md={4}>
          <FormInputText
            id="nombre"
            name="sector"
            control={control}
            label="Nombre"
            bgcolor="background.paper"
            clearable
          />
        </Grid>
      </Grid>
    </Box>
  )
}
