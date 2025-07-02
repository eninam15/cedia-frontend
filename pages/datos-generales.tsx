import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Box, Tab } from '@mui/material'
import { NextPage } from 'next'
import React, { useState } from 'react'
import DatosSectoriales from '../modules/datos-generales/ui/datosSectoriales'
import ComparativaGGAA from '../modules/datos-generales/ui/comparativaGgaa'
import DatosGenerales from '../modules/datos-generales/ui/datosGenerales'
import dynamic from 'next/dynamic'
import CruceDeVariable from '../modules/datos-generales/ui/cruceDeVariable'

const MapaGeoreferenciaDeVariables = dynamic(
  () =>
    import('../modules/datos-generales/ui/mapas/mapaGeoreferenciaDeVariables'),
  { ssr: false }
)
const Sectores: NextPage = () => {
  const [pestania, setPestania] = useState<string>('0')

  const clickPestania = (
    evento: React.BaseSyntheticEvent,
    nuevoPestania: string
  ) => {
    setPestania(nuevoPestania)
  }

  return (
    <>
      <Box>
        <TabContext value={pestania}>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <TabList onChange={clickPestania}>
              <Tab label="DATOS GENERALES" value="0" />
              <Tab label="DATOS SECTORIALES" value="1" />
              <Tab label="COMPARATIVA GGAA" value="2" />
              <Tab label="CRUCE DE VARIABLES" value="3" />
              <Tab label="GEOREFENCIA DE VARIABLES" value="4" />
            </TabList>
          </Box>
          <TabPanel value="0">
            <DatosGenerales />
          </TabPanel>
          <TabPanel value="1">
            <DatosSectoriales />
          </TabPanel>
          <TabPanel value="2">
            <ComparativaGGAA />
          </TabPanel>
          <TabPanel value="3">
            <CruceDeVariable />
          </TabPanel>
          <TabPanel value="4">GEROGRAFIA DE VARIABLES</TabPanel>
          <TabPanel value="3">CRUCE DE VARIABLES</TabPanel>
          <TabPanel value="4">
            <MapaGeoreferenciaDeVariables />
          </TabPanel>
        </TabContext>
      </Box>
    </>
  )
}

export default Sectores
