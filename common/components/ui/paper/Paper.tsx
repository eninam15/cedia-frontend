import { Paper, Typography, Grid } from '@mui/material'
import { Icono } from '..'

interface DataCardProps {
  icono: string
  titulo: string
  contenido: string | number
  flexIcono?: number
  flexTitulo?: number
  flexContenido?: number
}

const DataCard: React.FC<DataCardProps> = ({
  icono,
  titulo,
  contenido,
  flexIcono = 0.1,
  flexTitulo = 0.25,
  flexContenido = 0.55,
}) => (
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
      {icono}
    </Icono>
    <Typography
      variant="caption"
      color="text.secondary"
      sx={{ textAlign: 'left', flex: flexTitulo }}
    >
      {titulo}
    </Typography>
    <Typography
      variant="body2"
      fontWeight="bold"
      sx={{ textAlign: 'left', flex: flexContenido }}
    >
      {contenido}
    </Typography>
  </Paper>
)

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
    <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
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
