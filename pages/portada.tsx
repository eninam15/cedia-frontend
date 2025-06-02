import { Grid, Typography } from '@mui/material'
import { NextPage } from 'next'
import dynamic from 'next/dynamic'

const MapComponent = dynamic(() => import('./componentesMapa'), { ssr: false })

const Portada: NextPage = () => {
  return (
    <Grid
      container
      spacing={0}
      direction="column"
      alignItems="center"
      justifyContent="center"
      style={{ minHeight: '100vh' }}
    >
      <Typography variant="h4" component="h1"></Typography>
      <MapComponent />
    </Grid>
  )
}

export default Portada
