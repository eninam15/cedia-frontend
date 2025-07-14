import {
  Paper,
  Typography,
  Switch,
  FormControlLabel,
  Grid,
  Box,
} from '@mui/material'
import { useState, useEffect } from 'react'
import {
  SectorMapaType,
  SubsectoresMapasType,
  VariableMapaType,
  SubvariableMapaType,
  RegistroMapaType,
} from '../../types/sectorTypes'

interface SwitchState {
  [variableName: string]: {
    estado: boolean
  }
}

interface PaperGeoreferenciaDeVariablesProps {
  mostrar: boolean
  sector: SectorMapaType | null | undefined
  subsector?: SubsectoresMapasType | null | undefined
  variable?: VariableMapaType | null | undefined
  subVariable?: SubvariableMapaType | null | undefined
  registro?: RegistroMapaType | null | undefined
  entidadSwitch1: (id: string[]) => void
  entidadSwitch2: (id: string[]) => void
}

const PaperGeoreferenciaDeVariables: React.FC<
  PaperGeoreferenciaDeVariablesProps
> = ({
  sector,
  entidadSwitch1: siHayEntidadEnSwitch1,
  entidadSwitch2: siHayEntidadEnSwitch2,
}) => {
  const [estadoSwitches, setEstadoSwitches] = useState<SwitchState>({})

  useEffect(() => {
    if (!sector) {
      setEstadoSwitches({})
      siHayEntidadEnSwitch1([])
      siHayEntidadEnSwitch2([])
      return
    }

    const parametroActivado = Object.keys(estadoSwitches).filter(
      (nombre) => estadoSwitches[nombre]?.estado
    )

    const nombreActivado1 = parametroActivado[0]
    const nombreActivado2 = parametroActivado[1]

    const idsSwitch1: string[] = []
    const idsSwitch2: string[] = []

    sector.subsectores?.forEach((subsector) => {
      subsector.variables?.forEach((variable) => {
        if (
          variable.nombre === nombreActivado1 ||
          variable.nombre === nombreActivado2
        ) {
          variable.subvariables?.forEach((subvariable) => {
            if (subvariable.agrupador && subvariable.registros) {
              subvariable.registros.forEach((registro) => {
                if (registro.idEntidad) {
                  if (variable.nombre === nombreActivado1) {
                    idsSwitch1.push(registro.idEntidad)
                  } else {
                    idsSwitch2.push(registro.idEntidad)
                  }
                }
              })
            }
          })
        }
      })
    })

    const ordenarSwitch1 = [...new Set(idsSwitch1)].sort(
      (a, b) => parseInt(a) - parseInt(b)
    )
    const ordenarSwitch2 = [...new Set(idsSwitch2)].sort(
      (b, a) => parseInt(b) - parseInt(a)
    )

    siHayEntidadEnSwitch1(ordenarSwitch1)
    siHayEntidadEnSwitch2(ordenarSwitch2)
  }, [sector, estadoSwitches, siHayEntidadEnSwitch1, siHayEntidadEnSwitch2])

  const controlEstadoSwitches = (nombre: string) => {
    setEstadoSwitches((prev) => {
      const activas = Object.keys(prev).filter((key) => prev[key]?.estado)
      const yaActivo = prev[nombre]?.estado || false

      if (!yaActivo && activas.length >= 2) {
        alert('Solo puedes seleccionar hasta 2 variables.')
        return prev
      }

      return {
        ...prev,
        [nombre]: { estado: !yaActivo },
      }
    })
  }

  if (!sector) {
    return (
      <Paper sx={{ p: 2, m: 1 }}>
        <Typography variant="h6" gutterBottom>
          Seleccione un sector para ver sus variables.
        </Typography>
      </Paper>
    )
  }

  return (
    <Grid item md={12} xs={12}>
      <Box
        sx={{
          p: 0,
          bgcolor: 'background.paper',
          boxShadow: 3,
          width: '98%',
          borderRadius: 5,
          overflow: 'auto',
          flexDirection: 'column',
          height: '70vh',
          marginLeft: '2%',
          backgroundColor: '#fdea',
        }}
      >
        <Typography
          variant="subtitle1"
          gutterBottom
          align="center"
          bgcolor="#0fff"
          color="#00000f"
        >
          Seleccione hasta 2 variables para el mapa
        </Typography>
        <Paper elevation={10} sx={{ padding: 2 }}>
          {sector.subsectores?.map((subsector) => (
            <Box key={subsector.id} sx={{ mb: 2 }}>
              <Typography
                sx={{
                  background: 'rgb(80, 192, 178)',
                  padding: '5px',
                  color: 'white',
                }}
                textAlign="center"
              >
                {subsector.nombre}
              </Typography>

              {subsector.variables?.map((variable) => {
                const estaActivo =
                  estadoSwitches[variable.nombre]?.estado || false
                const puedeActivarse = variable.subvariables?.some(
                  (sub) => sub.agrupador && sub.registros?.length
                )

                const activas = Object.keys(estadoSwitches).filter(
                  (key) => estadoSwitches[key]?.estado
                )
                const deshabilitado = !estaActivo && activas.length >= 2

                const valorRegistro = variable.subvariables?.find(
                  (subvariable) =>
                    subvariable.agrupador && subvariable.registros?.length
                )?.registros?.[0]?.valor

                if (!valorRegistro) {
                  return null
                }

                return (
                  <Box
                    key={variable.id}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ py: 0.5 }}
                  >
                    <Typography variant="body2">{valorRegistro}</Typography>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={estaActivo}
                          onChange={() =>
                            controlEstadoSwitches(variable.nombre)
                          }
                          color="secondary"
                          disabled={deshabilitado || !puedeActivarse}
                        />
                      }
                      label=""
                      labelPlacement="start"
                      sx={{ m: 0 }}
                    />
                  </Box>
                )
              })}
            </Box>
          ))}
        </Paper>
      </Box>
    </Grid>
  )
}

export default PaperGeoreferenciaDeVariables
