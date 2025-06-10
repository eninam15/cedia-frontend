import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Box, Tab } from '@mui/material'
import { NextPage } from 'next'
import React, { useState } from 'react'
import DatosSectoriales from '../modules/datos-generales/ui/datosSectoriales'
import PieDoughnutChart from '../common/components/ui/echarts/pieChart/PieDoughnutChart'
import ScatterChart, { CoordenadasType } from '../common/components/ui/echarts/scatterChart/ScatterChart'
import GaugeChart from '../common/components/ui/echarts/gauge/GaugeChart'
import DetailedIconChart from '../common/components/ui/echarts/iconChart/DetailedIconChart'
import { IconDataPanel } from '../common/components/ui/echarts/iconChart/IconDataPanel'
import IndicatorIconChart from '../common/components/ui/echarts/iconChart/IndicatorIconChart'
import GroupedBarChart from '../common/components/ui/echarts/barChart/GroupedBar'
import VistaGraficaSeleccionada from '../modules/datos-generales/ui/vistaGraficaSeleccionada'
import ComparativaGGAA from '../modules/datos-generales/ui/comparativaGgaa'


const Sectores: NextPage = () => {
  const [pestania, setPestania] = useState<string>('1')

  const clickPestania = (
    evento: React.BaseSyntheticEvent,
    nuevoPestania: string
  ) => {
    setPestania(nuevoPestania)
  }

  const quemandoDatos = [
    {
      nombre: 'Poblacion',
      datos: [
        { nombre: 'Aaa', valor: 1397 },
        { nombre: 'Eee', valor: 1127 },
        { nombre: 'Iii', valor: 1523 },
        { nombre: 'Ooo', valor: 923 },
        { nombre: 'Uuu', valor: 844 },
        { nombre: 'Lll', valor: 1744 },
      ],
    },
  ]

  const quemandoDatosDispersion: CoordenadasType[] = [
    {
      entidad: 'Aadf',
      coordenadas: [5, 60],
    },
    {
      entidad: 'Basdf',
      coordenadas: [7, 71],
    },
    {
      entidad: 'Casdf',
      coordenadas: [4, 50],
    },
    {
      entidad: 'Dasd',
      coordenadas: [6, 40],
    },
    {
      entidad: 'Eddd  ',
      coordenadas: [8, 35],
    },
  ]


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
            {/* <ScatterChart id='asd' muestra />  */}
            {/* <PieDoughnutChart id='123' muestra /> */}

            {/*<GaugeChart id='324234' muestra/>
            <DetailedIconChart id='asdasd' muestra/> */}
            {/* <IconDataPanel id='11  v' nombre='as' muestra/> */}
            {/* <IndicatorIconChart id='mmm' titulo='tituloasdfsdfsdf' valor={100}/>
            <GroupedBarChart id='aa' muestraAgrupada/> */}

            {/* <VistaGraficaSeleccionada graficaSeleccionada='GIN' muestra /> */}
            {/* <VistaGraficaSeleccionada graficaSeleccionada='GIN' muestra /> */}
            {/* <VistaGraficaSeleccionada graficaSeleccionada='GID' muestra /> */}
            {/* <VistaGraficaSeleccionada graficaSeleccionada='GLS' muestra /> */}

          </TabPanel>
          <TabPanel value="3">CRUCE DE VARIABLES</TabPanel>
          <TabPanel value="4">GEROGRAFIA DE VARIABLES</TabPanel>
        </TabContext>
      </Box>
    </>
  )
}

export default Sectores