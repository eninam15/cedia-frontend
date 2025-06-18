import { useEffect, useState } from "react"
import { GraficoSeleccionado, PeticionNivelType, SectorType } from "../types/sectorTypes"
import FiltroCruceDeVariable from "./filtroCruceDeVariable"
import { useAlerts } from "../../../common/hooks"
import { Servicios } from "../../../common/services"
import { Constantes } from "../../../config"
import { imprimir } from "../../../common/utils/imprimir"
import { InterpreteMensajes } from "../../../common/utils"
import FiltroSector from "./filtroSector"
import { Box, Grid, Paper } from "@mui/material"

const CruceDeVariable = () => {
    const [datosEntidades, setDatosEntidades] = useState<PeticionNivelType>()
    const [datosSectores, setDatosSectores] = useState<SectorType[]>([])
    const [sectorSeleccionado, setSectorSeleccionado] = useState<SectorType>()
    const [estadoSwitches, setEstadoSwitches] = useState<{
        [key: string]: { codigoGrafica: string; estado: boolean }
    }>({})
    const [estadoGraficos, setEstadoGraficos] = useState<{
        [ket: string]: GraficoSeleccionado
    }>({})
    const { Alerta } = useAlerts()

    const seleccionarSector = (id: string) => {
        setSectorSeleccionado(datosSectores.find((sector) => sector.id === id))
        setEstadoSwitches({})
    }

    const obtenerEntidadesPeticion = async () => {
        try {
            const respuesta = await Servicios.get({
                url: `${Constantes.baseUrl}/entidad2/niveles`,
            })
            setDatosEntidades(respuesta.datos)
        } catch (e) {
            imprimir('Error al obtener entidades', e)
            Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
        }
    }
    const obtenerSectoresPeticion = async () => {
        try {
            const respuesta = await Servicios.get({
                url: `${Constantes.baseUrl}/sector2/subsectores-variables`,
            })
            setDatosSectores(respuesta.datos)
        } catch (e) {
            imprimir('Error al obtner sectores', e)
            Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
        }
    }

    useEffect(() => {
        obtenerEntidadesPeticion()
            .then(() => obtenerSectoresPeticion())
            .catch((e) => {
                imprimir('Error al obtener entidades', e)
                Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
            })

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <>
            {datosEntidades && (
                <FiltroCruceDeVariable
                    nivelesDisponibles={datosEntidades}
                    sectoresDisponibles={datosSectores}
                    accionCorrecta={seleccionarSector}
                />
            )}
            <>Horizontales</>
        </>
    )
}

export default CruceDeVariable