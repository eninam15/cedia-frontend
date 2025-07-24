import { Paper, Typography, Grid, Tooltip } from '@mui/material'
import { Icono } from '..'
import React from 'react'

interface DataCardProps {
  icono: string
  titulo: string
  contenido: string | number
  flexIcono?: number
  flexTitulo?: number
  flexContenido?: number
  organizacionPolitica?: string
  votacion?: number | string
}

const DataCard: React.FC<DataCardProps> = ({
  icono,
  titulo,
  contenido,
  flexIcono = 0.1,
  flexTitulo = 0.4,
  flexContenido = 0.5,
  organizacionPolitica,
  votacion,
}) => {
  const tieneFlotantes = organizacionPolitica && votacion !== undefined

  const flotantes = (
    <>
      {organizacionPolitica && (
        <Typography color="inherit" variant="body2">
          <b>Organizacion Politica:</b> {organizacionPolitica}
        </Typography>
      )}
      {votacion !== undefined && (
        <Typography color="inherit" variant="body2">
          <b>Votacion:</b> {votacion}
        </Typography>
      )}
    </>
  )

  const tarjetas = (
    <Paper
      variant="outlined"
      sx={{
        p: 1,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        mt: 1,
      }}
    >
      <Icono color="secondary" sx={{ textAlign: 'left', flex: flexIcono }}>
        {icono || 'help_outline'}
      </Icono>
      <Typography
        variant="caption"
        fontWeight="bold"
        sx={{ textAlign: 'left', flex: flexTitulo }}
      >
        {titulo}
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ textAlign: 'left', flex: flexContenido }}
      >
        {contenido}
      </Typography>
    </Paper>
  )

  return tieneFlotantes ? (
    <Tooltip title={flotantes}>{tarjetas}</Tooltip>
  ) : (
    tarjetas
  )
}

interface DataSectionProps {
  titulo: string
  items: DataCardProps[]
  children?: React.ReactNode
}

const DataSection: React.FC<DataSectionProps> = ({
  titulo,
  items,
  children,
}) => (
  <>
    <Typography variant="subtitle2" sx={{ mt: 1, mb: 1 }} fontWeight="bold">
      {titulo}
    </Typography>
    <Grid container spacing={1}>
      <Grid item xs={12}>
        {items.map((item, index) => (
          <DataCard key={index} {...item} />
        ))}
        {children}
      </Grid>
    </Grid>
  </>
)
export default DataSection
