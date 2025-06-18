import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Box, Tab } from '@mui/material'
import { NextPage } from 'next'
import React, { useState } from 'react'
import DatosSectoriales from '../modules/datos-generales/ui/datosSectoriales'
import ComparativaGGAA from '../modules/datos-generales/ui/comparativaGgaa'
import CruceDeVariable from '../modules/datos-generales/ui/cruceDeVariable'

const Sectores: NextPage = () => {
  const [pestania, setPestania] = useState<string>('1')

  const clickPestania = (
    evento: React.BaseSyntheticEvent,
    nuevoPestania: string
  ) => {
    setPestania(nuevoPestania)
  }

  return (
    <>
      <Box
      >
        <TabContext value={pestania}>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <TabList onChange={clickPestania}>
              <Tab label="DATOS SECTORIALES" value="1" />
              <Tab label="COMPARATIVA GGAA" value="2" />
              <Tab label="CRUCE DE VARIABLES" value="3" />
              <Tab label="GEROGRAFIA DE VARIABLES" value="4" />
            </TabList>
          </Box>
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
        </TabContext>
      </Box>
    </>
  )
}

export default Sectores