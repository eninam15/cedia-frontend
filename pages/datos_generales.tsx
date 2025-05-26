import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Box, Tab, Paper, Typography, Grid } from '@mui/material'
import { NextPage } from 'next'
import React, { useState } from 'react'
import Sector from './sector'
  ; import { CustomSwitch } from '../common/components/ui/botones/CustomSwitch'
('../../modules/admin/entidades/ui/FiltroEntidades')

export interface NivelType {
  id: string
  codigo: string
  nombre: string
}

export interface EntidadNivelType {
  id: string
  codigoMefp: string
  nombre: string
}

export interface FichaType {
  id: string
  nombreFicha: string
}

const nivelesData: NivelType[] = [
  { id: '1', codigo: 'dpto', nombre: 'Departamental' },
  { id: '2', codigo: 'munc', nombre: 'Municipal' },
  { id: '3', codigo: 'reg', nombre: 'Regional' },
  { id: '4', codigo: 'gaioc', nombre: 'Gobiernos Autonomos' },
]
const codigoMefpData: EntidadNivelType[] = [
  { id: '1', codigoMefp: '901', nombre: 'Chuquisaca' },
  { id: '2', codigoMefp: '902', nombre: 'La Paz' },
  { id: '3', codigoMefp: '903', nombre: 'Regional' },
  { id: '4', codigoMefp: '904', nombre: 'Cochabamba' },
  { id: '5', codigoMefp: '905', nombre: 'Oruro' },
  { id: '6', codigoMefp: '906', nombre: 'Potosi' },
  { id: '7', codigoMefp: '907', nombre: 'Tarija' },
  { id: '8', codigoMefp: '908', nombre: 'Santa Cruz' },
  { id: '9', codigoMefp: '909', nombre: 'Beni' },
]
const fichasData: FichaType[] = [
  { id: '1', nombreFicha: 'Ficha Datos Fiscales' },
  { id: '2', nombreFicha: 'Ficha de Materia de Genero' },
  {
    id: '3',
    nombreFicha: 'Ficha de Materia de Derechos Sexuales y Reproductivos',
  },
  { id: '4', nombreFicha: 'Ficha de Datos Departamentales' },
]

export interface VariableType {
  id: string
  nombre: string
}

export interface SubsectorType {
  id: string
  nombre: string
  variables: VariableType[]
}


const subsectoresData: SubsectorType[] = [

  { id: '1', nombre: 'COMP GOB', variables: [{ id: '1', nombre: 'Composición de gobierno: Órgano Legislativo' },] },
  { id: '2', nombre: 'RECURSOS', variables: [{ id: '1', nombre: 'Dependencia fiscal (MM Bs.)' }, { id: '2', nombre: 'Composición de recursos propios (2022) (MM. Bs y porcentaje)' }, { id: '2', nombre: 'Saldos fiscales (MM Bs.)' },] },
  { id: '3', nombre: 'GASTOS', variables: [{ id: '1', nombre: 'Ejecución del gasto total (MM Bs. y porcentaje)' }, { id: '2', nombre: 'Distribución del gasto sectorial (MM Bs. y porcentaje)' },] },
  { id: '3', nombre: 'GASTOS', variables: [{ id: '1', nombre: 'Ejecución del gasto total (MM Bs. y porcentaje)' }, { id: '2', nombre: 'Distribución del gasto sectorial (MM Bs. y porcentaje)' },] },
  { id: '3', nombre: 'GASTOS', variables: [{ id: '1', nombre: 'Ejecución del gasto total (MM Bs. y porcentaje)' }, { id: '2', nombre: 'Distribución del gasto sectorial (MM Bs. y porcentaje)' },] },
  { id: '3', nombre: 'GASTOS', variables: [{ id: '1', nombre: 'Ejecución del gasto total (MM Bs. y porcentaje)' }, { id: '2', nombre: 'Distribución del gasto sectorial (MM Bs. y porcentaje)' },] },
  { id: '3', nombre: 'GASTOS', variables: [{ id: '1', nombre: 'Ejecución del gasto total (MM Bs. y porcentaje)' }, { id: '2', nombre: 'Distribución del gasto sectorial (MM Bs. y porcentaje)' },] },
  { id: '3', nombre: 'GASTOS', variables: [{ id: '1', nombre: 'Ejecución del gasto total (MM Bs. y porcentaje)' }, { id: '2', nombre: 'Distribución del gasto sectorial (MM Bs. y porcentaje)' },] },
  { id: '3', nombre: 'GASTOS', variables: [{ id: '1', nombre: 'Ejecución del gasto total (MM Bs. y porcentaje)' }, { id: '2', nombre: 'Distribución del gasto sectorial (MM Bs. y porcentaje)' },] },
  { id: '3', nombre: 'GASTOS', variables: [{ id: '1', nombre: 'Ejecución del gasto total (MM Bs. y porcentaje)' }, { id: '2', nombre: 'Distribución del gasto sectorial (MM Bs. y porcentaje)' },] },
  { id: '3', nombre: 'GASTOS', variables: [{ id: '1', nombre: 'Ejecución del gasto total (MM Bs. y porcentaje)' }, { id: '2', nombre: 'Distribución del gasto sectorial (MM Bs. y porcentaje)' },] },

  { id: '3', nombre: 'GASTOS', variables: [{ id: '1', nombre: 'Ejecución del gasto total (MM Bs. y porcentaje)' }, { id: '2', nombre: 'Distribución del gasto sectorial (MM Bs. y porcentaje)' },] },
  { id: '3', nombre: 'GASTOS', variables: [{ id: '1', nombre: 'Ejecución del gasto total (MM Bs. y porcentaje)' }, { id: '2', nombre: 'Distribución del gasto sectorial (MM Bs. y porcentaje)' },] },
]


const Sectores: NextPage = () => {
  const [pestania, setPestania] = useState('1')

  const clickPestania = (
    evento: React.BaseSyntheticEvent,
    nuevoPestania: string
  ) => {
    setPestania(nuevoPestania)
  }

  return (
    <>
      <Box
        sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        <TabContext value={pestania}>
          <Box display={'flex'}>
            <TabList onChange={clickPestania}>
              <Tab label="DATOS SECTORIALES" value="1" />
              <Tab label="COOPERATIVA G G A A" value="2" />
              <Tab label="CRUCE DE VARIABLES" value="3" />
              <Tab label="GEROGRAFIA DE VARIABLES" value="4" />
            </TabList>
          </Box>
          <TabPanel value="1" sx={{ minWidth: '100vh' }}>
            <Sector
              defectoCogigoNivel="dpto"
              defectoCodigoMefp=""
              defectoCodigoFicha=""
              nivelesDisponibles={nivelesData}
              entidadesPorNivelDisponibles={codigoMefpData}
              fichasDisponibles={fichasData}
            />

            <Grid container sm={5} justifyContent={'space-between'}>
              <Paper elevation={10} sx={{ padding: 2 }}>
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

              </Paper>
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