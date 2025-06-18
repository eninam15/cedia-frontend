import { Card } from "@mui/material"
import { ChartDataType } from "../../../common/types/graficoType"
import { mapaGraficos } from "../types/selectorDinamico"

export interface Props {
    id: string
    codigoGrafica: string
    datos?: ChartDataType[]
    titulo?: string
    subTitulo?: string
    muestra?: boolean
}
const VistaGraficaSelecionada: React.FC<Props> = ({ id, codigoGrafica, datos, titulo, subTitulo, muestra = false, }) => {
    const GraficaComponente = mapaGraficos[codigoGrafica]
    if (!GraficaComponente) {
        return <Card>No se encontro el grafico.</Card>
    }
    return (<Card>
        <GraficaComponente
            id={`${id}-grafico-${codigoGrafica}-${titulo}`}
            titulo={titulo}
            subTitulo={subTitulo}
            datos={datos}
            //tendencia
            stack
            labelY="valores"
            muestra={muestra}
        />
    </Card>)
}



export default VistaGraficaSelecionada