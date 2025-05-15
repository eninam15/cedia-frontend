import type { NextPage } from 'next'
import { LayoutLogin } from '../../common/components/layouts'
import { Box, useMediaQuery, useTheme } from '@mui/material'
import Typography from '@mui/material/Typography'
import { delay, InterpreteMensajes, siteName } from '../../common/utils'
import { Constantes } from '../../config'
import { Servicios } from '../../common/services'
import { useFullScreenLoading } from '../../context/ui'
import { useEffect } from 'react'
import { useAlerts } from '../../common/hooks'
import { imprimir } from '../../common/utils/imprimir'
import LoginContainer from '../../modules/login/ui/LoginContainer'

const Index: NextPage = () => {
  const theme = useTheme()
  const pequenio = useMediaQuery(theme.breakpoints.down('md'))

  const { Alerta } = useAlerts()
  const { mostrarFullScreen, ocultarFullScreen } = useFullScreenLoading()

  const obtenerEstado = async () => {
    try {
      mostrarFullScreen()
      await delay(1000)
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/estado`,
        body: {},
        headers: {
          accept: 'application/json',
        },
      })
      imprimir(`Se obtuvo el estado 🙌`, respuesta)
    } catch (e) {
      imprimir(`Error al obtener estado`, e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    } finally {
      ocultarFullScreen()
    }
  }

  useEffect(() => {
    obtenerEstado().then(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <LayoutLogin title={siteName()}>
      <Box
        display= "flex"
        flexDirection= {pequenio ? 'column' : 'row'}
        width= "100%"
        height= "85vh"
        justifyContent= {pequenio ? 'center' : 'space-between'}
        alignItems= "center"
      >
        <Box width= {pequenio ? '100%' : '50%'}>
          <Box
            display= "flex"
            justifyContent= "center"
            minHeight= {pequenio ? '25vh' : '80vh'}
            padding= {pequenio ? '1em' : '0em'}
            sx={{
              textShadow: '4px 4px 3px rgba(0,0,0,0.6)',
            }}
          >
            <Box
              display= "flex"
              flexDirection= "column"
              justifyContent= "center"
              alignItems= {pequenio ? 'center' : 'flex-start'}
              paddingLeft = {pequenio ? '0rem' : '3em'}
            >
              <Typography
                variant= "h2"
                component= "h1"
                fontWeight= "1000"
                color= "primary"
              >
                CEDIA
              </Typography>
              <Typography
                variant= "h4"
                component= "h2"
                fontWeight= "1000"
                // TODO: Configurar paleta de colores cuando se tenga la gama de colores para el cedia
                color= "white"
                textAlign={pequenio ? 'center' : 'left'}
              >
                Centro de{' '}
                <Box
                  component="span"
                  sx={{ color: 'primary.main', fontWeight: '1000' }}
                >
                  Datos Autonómicos
                </Box>
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          width={pequenio ? '100%' : '50%'}
        >
          <Box display="flex" justifyContent="space-around" alignItems="center">
            <LoginContainer />
          </Box>
        </Box>
      </Box>
    </LayoutLogin>
  )
}

export default Index