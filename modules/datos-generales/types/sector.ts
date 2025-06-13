import GroupedBarChart from "../../../common/components/ui/echarts/barChart/GroupedBar"
import HorizontalBarChart from "../../../common/components/ui/echarts/barChart/HorizontalBarChartC"
import OppositeBarChart from "../../../common/components/ui/echarts/barChart/OppositeBar"
import VerticalBarChart from "../../../common/components/ui/echarts/barChart/VerticalBarChart"
import GaugeChart from "../../../common/components/ui/echarts/gauge/GaugeChart"
import DetailedIconChart from "../../../common/components/ui/echarts/iconChart/DetailedIconChart"
import LineStackedChart from "../../../common/components/ui/echarts/linealChart/LineChart"
import { ChartDataType } from "../../../common/types/graficoType"

export const tiposGrafico = {
    GBV: 'GBV',
    GBH: 'GBH',
    GBA: 'GBA',
    GBO: 'GBO',
    GDP: 'GDP',
    GIC: 'GIC',
    GIN: 'GIN',
    GID: 'GID',
    GLS: 'GLS',
    GDD: 'GDD',
}

export const mapaGraficos = {
    [tiposGrafico.GBV]: VerticalBarChart,
    [tiposGrafico.GBH]: HorizontalBarChart,
    [tiposGrafico.GBA]: GroupedBarChart,
    [tiposGrafico.GBO]: OppositeBarChart,
    [tiposGrafico.GIC]: GaugeChart,
    // [tiposGrafico.GID]: DetailedIconChart,
    // [tiposGrafico.GLS]: LineStackedChart,
}

export const quemandoDatosCanes: ChartDataType[] = [
    {
        nombre: 'Poblacion Canina',
        datos: [
            { nombre: 'Pastor Alemán', valor: 12 },
            { nombre: 'Chihuahua', valor: 22 },
            { nombre: 'Labrador', valor: 30 },
            { nombre: 'Bulldog', valor: 18 },
            { nombre: 'Golden Retriever', valor: 25 },
            { nombre: 'Poodle', valor: 15 },
            { nombre: 'Beagle', valor: 20 }
        ]
    },
]

export const quemandoDatosCanesAgrupados: ChartDataType[] = [
    {
        nombre: '2021',
        datos: [
            { nombre: 'Pastor Alemán', valor: 10 },
            { nombre: 'Chihuahua', valor: 15 },
            { nombre: 'Labrador', valor: 20 },
            { nombre: 'Bulldog', valor: 10 },
            { nombre: 'Golden Retriever', valor: 18 },
            { nombre: 'Poodle', valor: 12 },
            { nombre: 'Beagle', valor: 15 }
        ]
    },
    {
        nombre: '2022',
        datos: [
            { nombre: 'Pastor Alemán', valor: 12 },
            { nombre: 'Chihuahua', valor: 22 },
            { nombre: 'Labrador', valor: 30 },
            { nombre: 'Bulldog', valor: 18 },
            { nombre: 'Golden Retriever', valor: 25 },
            { nombre: 'Poodle', valor: 15 },
            { nombre: 'Beagle', valor: 20 }
        ]
    },
    {
        nombre: '2023',
        datos: [
            { nombre: 'Pastor Alemán', valor: 15 },
            { nombre: 'Chihuahua', valor: 25 },
            { nombre: 'Labrador', valor: 35 },
            { nombre: 'Bulldog', valor: 20 },
            { nombre: 'Golden Retriever', valor: 30 },
            { nombre: 'Poodle', valor: 18 },
            { nombre: 'Beagle', valor: 25 }
        ]
    },
    {
        nombre: 'Total',
        datos: [
            { nombre: 'Pastor Alemán', valor: 37 },
            { nombre: 'Chihuahua', valor: 62 },
            { nombre: 'Labrador', valor: 85 },
            { nombre: 'Bulldog', valor: 48 },
            { nombre: 'Golden Retriever', valor: 73 },
            { nombre: 'Poodle', valor: 45 },
            { nombre: 'Beagle', valor: 60 }
        ]
    }
]

export const quemandoDatosFelinos: ChartDataType[] = [
    {
        nombre: 'Poblacion Felina',
        datos: [
            { nombre: 'Siamés', valor: 8 },
            { nombre: 'Persa', valor: 10 },
            { nombre: 'Maine Coon', valor: 14 },
            { nombre: 'Ragdoll', valor: 12 },
            { nombre: 'Bengalí', valor: 9 },
            { nombre: 'Sphynx', valor: 7 },
            { nombre: 'British Shorthair', valor: 11 }
        ]
    }
]

export const quemandoDatosFelinosAgrupados: ChartDataType[] = [
    {
        nombre: '2021',
        datos: [
            { nombre: 'Siamés', valor: 5 },
            { nombre: 'Persa', valor: 7 },
            { nombre: 'Maine Coon', valor: 10 },
            { nombre: 'Ragdoll', valor: 8 },
            { nombre: 'Bengalí', valor: 6 },
            { nombre: 'Sphynx', valor: 4 },
            { nombre: 'British Shorthair', valor: 9 }
        ]
    },
    {
        nombre: '2022',
        datos: [
            { nombre: 'Siamés', valor: 8 },
            { nombre: 'Persa', valor: 10 },
            { nombre: 'Maine Coon', valor: 14 },
            { nombre: 'Ragdoll', valor: 12 },
            { nombre: 'Bengalí', valor: 9 },
            { nombre: 'Sphynx', valor: 7 },
            { nombre: 'British Shorthair', valor: 11 }
        ]
    },
    {
        nombre: '2023',
        datos: [
            { nombre: 'Siamés', valor: 10 },
            { nombre: 'Persa', valor: 12 },
            { nombre: 'Maine Coon', valor: 16 },
            { nombre: 'Ragdoll', valor: 14 },
            { nombre: 'Bengalí', valor: 11 },
            { nombre: 'Sphynx', valor: 9 },
            { nombre: 'British Shorthair', valor: 13 }
        ]
    },
    {
        nombre: 'Total',
        datos: [
            { nombre: 'Siamés', valor: 23 },
            { nombre: 'Persa', valor: 29 },
            { nombre: 'Maine Coon', valor: 40 },
            { nombre: 'Ragdoll', valor: 34 },
            { nombre: 'Bengalí', valor: 26 },
            { nombre: 'Sphynx', valor: 20 },
            { nombre: 'British Shorthair', valor: 33 }
        ]
    }
]

export const quemandoDatosPesesDeColores: ChartDataType[] = [{
    nombre: 'Poblacion de Peces de Acuario',
    datos: [
        { nombre: 'Guppy', valor: 15 },
        { nombre: 'Neón', valor: 20 },
        { nombre: 'Angelfish', valor: 10 },
        { nombre: 'Beta', valor: 8 },
        { nombre: 'Platy', valor: 12 },
        { nombre: 'Molly', valor: 14 },
    ]
}]



export const quemandoDatosPesesDeColoresAgrupados: ChartDataType[] = [
    {
        nombre: '2021',
        datos: [
            { nombre: 'Guppy', valor: 5 },
            { nombre: 'Neón', valor: 7 },
            { nombre: 'Angelfish', valor: 4 },
            { nombre: 'Beta', valor: 3 },
            { nombre: 'Platy', valor: 6 },
            { nombre: 'Molly', valor: 8 }
        ]
    },
    {
        nombre: '2022',
        datos: [
            { nombre: 'Guppy', valor: 10 },
            { nombre: 'Neón', valor: 12 },
            { nombre: 'Angelfish', valor: 8 },
            { nombre: 'Beta', valor: 6 },
            { nombre: 'Platy', valor: 9 },
            { nombre: 'Molly', valor: 11 }
        ]
    },
    {
        nombre: '2023',
        datos: [
            { nombre: 'Guppy', valor: 15 },
            { nombre: 'Neón', valor: 20 },
            { nombre: 'Angelfish', valor: 10 },
            { nombre: 'Beta', valor: 8 },
            { nombre: 'Platy', valor: 12 },
            { nombre: 'Molly', valor: 14 }
        ]
    },
    {
        nombre: 'Total',
        datos: [
            { nombre: 'Guppy', valor: 30 },
            { nombre: 'Neón', valor: 39 },
            { nombre: 'Angelfish', valor: 22 },
            { nombre: 'Beta', valor: 17 },
            { nombre: 'Platy', valor: 27 },
            { nombre: 'Molly', valor: 33 }
        ]
    }
]
export const datosIconosDetallados: ChartDataType[] = [
  {
    nombre: 'ESTABLECIMIENTOS DE SALUD',
    datos: [
      { nombre: '2011', valor: 78 },
      { nombre: '2015', valor: 98 },
      { nombre: '2015', valor: 98 },
    ],
  },
  {
    nombre: 'NÚMERO UNIDADES EDUCATIVA',
    datos: [
      { nombre: '2011', valor: 58 },
      { nombre: '2015', valor: 28 },
    ],
  },
]
export const datosMuestraReloj: ChartDataType[] = [
  {
    nombre: '2012',
    datos: [
      { nombre: 'Felinos', valor: 512.45, porcentaje: 68 },
      { nombre: 'Canes', valor: 750.66, porcentaje: 100 },
    ],
  },
  {
    nombre: '2014',
    datos: [
      { nombre: 'Felinos', valor: 1020.0, porcentaje: 91 },
      { nombre: 'Canes', valor: 1120.0, porcentaje: 100 },
    ],
  },
  {
    nombre: '2015',
    datos: [
      { nombre: 'Felinos', valor: 970.32, porcentaje: 85 },
      { nombre: 'Canes', valor: 1141.55, porcentaje: 100 },
    ],
  },
]