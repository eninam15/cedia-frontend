import { Box, Button, Card } from '@mui/material'
import { FormInputText } from '../../../common/components/ui/form'
import ProgresoLineal from '../../../common/components/ui/progreso/ProgresoLineal'
import Typography from '@mui/material/Typography'
import { useAuth } from '../../../context/auth'
import { useForm } from 'react-hook-form'
import { LoginType } from '../types/loginTypes'
import { useRouter } from 'next/router'
import { useFullScreenLoading } from '../../../context/ui'
import { delay } from '../../../common/utils'

const LoginContainer = () => {
  const router = useRouter()

  const { ingresar, progresoLogin } = useAuth()

  const { mostrarFullScreen, ocultarFullScreen } = useFullScreenLoading()

  const { handleSubmit, control } = useForm<LoginType>({
    defaultValues: {
      usuario: 'ADMINISTRADOR-TECNICO',
      contrasena: '123',
    },
  })

  const iniciarSesion = async ({ usuario, contrasena }: LoginType) => {
    await ingresar({ usuario, contrasena })
  }

  return (
    <Card
      sx={{
        maxWidth: { xs: '95%', sm: 400 },
        width: '22em',
        height: '24em',
        borderRadius: 6,
        p: 1,
        boxShadow: '14px 14px 31px -6px rgba(0,0,0,0.65)',
      }}
    >
      <form onSubmit={handleSubmit(iniciarSesion)}>
        <Box
          display="grid"
          justifyContent="center"
          alignItems="center"
          sx={{
            padding: '1rem 2rem',
          }}
        >
          <Typography
            align="center"
            color="secondary"
            sx={{
              mt: 1,
              mb: 2,
              fontWeight: 'bold',
              fontSize: '1.75rem',
              fontFamily: 'system-ui, sans-serif',
            }}
          >
            Inicio de Sesión
          </Typography>

          <FormInputText
            id={'usuario'}
            control={control}
            name="usuario"
            label="Usuario"
            size={'medium'}
            variant = {"standard"}
            labelVariant={'subtitle1'}
            disabled={progresoLogin}
            rules={{ required: 'Este campo es requerido' }}
          />
          <Box sx={{ mt: 1, mb: 1 }}></Box>
          <FormInputText
            id={'contrasena'}
            control={control}
            name="contrasena"
            label="Contraseña"
            size={'medium'}
            variant = {"standard"}
            labelVariant={'subtitle1'}
            type={'password'}
            disabled={progresoLogin}
            rules={{
              required: 'Este campo es requerido',
              minLength: {
                value: 3,
                message: 'Mínimo 3 caracteres',
              },
            }}
          />
          <Box sx={{ mt: 0.5, mb: 0.5 }}>
            <ProgresoLineal mostrar={progresoLogin} />
          </Box>
          <Box display="flex" flex="1" justifyContent="start">
            <Button
              onClick={async () => {
                mostrarFullScreen()
                await delay(500)
                await router.push({
                  pathname: '/recuperacion',
                })
                ocultarFullScreen()
              }}
              size={'small'}
              variant={'text'}
              disabled={progresoLogin}
              color="secondary"
              sx={{
                fontStyle: 'italic',
              }}
            >
              <Typography fontSize={'small'} sx={{ fontWeight: '600' }}>
                ¿Olvidaste tu contraseña?
              </Typography>
            </Button>
          </Box>
          <Box display="flex" justifyContent="flex-end" mt={2}>
            <Button
              type="submit"
              size="small"
              variant="contained"
              disabled={progresoLogin}
              sx={{
                backgroundColor: 'primary',
                paddingX: 3,
                paddingY: 1,
                borderRadius: 5,
                boxShadow: 3,
                textTransform: 'none',
                '&:hover': {
                  // TODO: Editar respecto a la gama de colores definida por el equipo
                  backgroundColor: '#12447f',
                },
              }}
            >
              <Typography
                color="secondary"
                sx={{
                  fontWeight: 600,
                }}
              >
                Iniciar sesión
              </Typography>
            </Button>
          </Box>
        </Box>
      </form>
    </Card>
  )
}

export default LoginContainer
