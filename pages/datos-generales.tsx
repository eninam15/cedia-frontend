import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Box, Tab, Paper, Typography, Grid } from '@mui/material'
import { NextPage } from 'next'
import React, { useEffect, useState } from 'react'
import Sector from './filtroSector'
  ; import { CustomSwitch } from '../common/components/ui/botones/CustomSwitch'
import { Servicios } from '../common/services';
import { Constantes } from '../config';
import { imprimir } from '../common/utils/imprimir';
import { useAlerts } from '../common/hooks';
import { InterpreteMensajes } from '../common/utils';
('../../modules/admin/entidades/ui/FiltroEntidades')

export interface EntidadType {
  id: string
  codigoMefp: string
  nombre: string
  coordenadasGeograficas: number[][]
}
export interface FichaType {
  id: string
  nombreFicha: string
}

export interface NivelGobiernoType {
  codigo: string
  nombre: string
  entidades: EntidadType[]
}

export interface PeticionNivelType {
  [key: string]: NivelGobiernoType
}

const Sectores: NextPage = () => {
  const [pestania, setPestania] = useState<string>('1')

  const [datosEntidades, setDatosEntidades] = useState<any[]>([])

  const { Alerta } = useAlerts()

  const clickPestania = (
    evento: React.BaseSyntheticEvent,
    nuevoPestania: string
  ) => {
    setPestania(nuevoPestania)
  }


  const obtenerEntidadesPeticion = async () => {
    try {
      const respuesta = await Servicios.get({
        url: `${Constantes.baseUrl}/entidad2/niveles`
      })
      setDatosEntidades(respuesta.datos)
    } catch (e) {
      imprimir('Error al obtener                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                entidades', e)
      Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
    }
  }


  useEffect(() => {
    obtenerEntidadesPeticion()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <Box
        sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <TabContext value={pestania}>
          <Box display='flex'>
            <TabList onChange={clickPestania}>
              <Tab label="DATOS SECTORIALES" value="1" />
              <Tab label="COOPERATIVA G G A A" value="2" />
              <Tab label="CRUCE DE VARIABLES" value="3" />
              <Tab label="GEROGRAFIA DE VARIABLES" value="4" />
            </TabList>
          </Box>
          <TabPanel value="1" sx={{ minWidth: '100vh' }}>
            <Sector
              nivelesDisponibles={datosEntidades}
              fichasDisponibles={[]}
            />

            <Grid container  justifyContent='space-between'>
              {/* <Paper elevation={10} sx={{ padding: 2 }}>
                {subsectoresData.map((subsectorData, indexSubsector) => (
                  <>
                    <Typography
                      key={`${subsectorData.id}-${indexSubsector}-nombre`}
                      sx={{
                        background: 'rgb(80, 192, 178)',
                        padding: '5px',
                        color: 'white',
                      }}
                      textAlign={'center'}
                    >
                      {subsectorData.nombre}
                    </Typography>
                    {subsectorData.variables.map((variable, indexVariable) => (
                      <Box key={`${variable.nombre}-${indexVariable}-variable`}
                        display='flex' justifyContent='space-between'>
                        <Typography>
                          {variable.nombre}
                        </Typography>
                        <CustomSwitch
                          id={`${variable.nombre}-${indexVariable}-boton`}
                          titulo=''
                          accion={() => {
                            alert('sea actvo')
                          }}
                          name='boton'
                          marcado={true}
                          color='error'
                        />
                      </Box>
                    ))}
                  </>
                ))}

              </Paper> */}
            </Grid>
          </TabPanel>
          <TabPanel value="2">COOPERATIVA G G A </TabPanel>
          <TabPanel value="3">CRUCE DE VARIABLES</TabPanel>
          <TabPanel value="4">GEROGRAFIA DE VARIABLES</TabPanel>
        </TabContext>
      </Box>
    </>
  )
}

export default Sectores