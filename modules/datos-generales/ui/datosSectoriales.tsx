import { useEffect, useState } from "react"
import { PeticionNivelType, SectorType } from "../types/sectorTypes"
import { useAlerts } from "../../../common/hooks"
import { Servicios } from "../../../common/services"
import { Constantes } from "../../../config"
import { imprimir } from "../../../common/utils/imprimir"
import { InterpreteMensajes } from "../../../common/utils"
import FiltroSector from "./filtroSector"
import { Box, Grid, Paper, Typography } from "@mui/material"
import { CustomSwitch } from "../../../common/components/ui/botones/CustomSwitch"


const DatosSectoriales = () => {
    const [datosEntidades, setDatosEntidades] = useState<PeticionNivelType>()
    const [datosSectores, setDatosSectores] = useState<SectorType[]>([])
    const [sectorSeleccionado, setSectorSeleccionado] = useState<SectorType>()
    const [estadoSwitches, setEstadoSwitches] = useState<{ [key: string]: boolean }>({})
    const { Alerta } = useAlerts()

    const seleccionarSector = (id: string) => {
        setSectorSeleccionado(datosSectores.find((sector) => sector.id === id))
        setEstadoSwitches({})
    }

    const obtenerEntidadesPeticion = async () => {
        try {
            const respuesta = await Servicios.get({
                url: `${Constantes.baseUrl}/entidad2/niveles`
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
                url: `${Constantes.baseUrl}/sector2/subsectores-variables`
            })
            setDatosSectores(respuesta.datos)
        } catch (e) {
            imprimir('Error al obtner sectores', e)
            Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
        }
    }
    const inicioEstadoSwitches = () => {
        const inicioEstadoSwitches: { [key: string]: boolean } = {}
        let activados = 0
        sectorSeleccionado?.subsectores.forEach((subsector) => {
            subsector.variables.forEach((variable) => {
                const seActiva = activados < 4
                inicioEstadoSwitches[variable.nombre] = seActiva
                if (seActiva) activados++
            })
        })
        setEstadoSwitches(inicioEstadoSwitches)
    }
    const controlEstadoSwitches = (id: string) => {
        const estaActivo = estadoSwitches[id] === true
        const activos = Object.values(estadoSwitches).filter((estado) => estado === true).length
        if (!estaActivo && activos >= 4) {
            Alerta({ mensaje: 'Solo se puede activar hasta 4 variables', variant: 'warning' })
            return
        }
        setEstadoSwitches(prevEstado => ({
            ...prevEstado,
            [id]: !estaActivo
        }))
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
    useEffect(() => {
        inicioEstadoSwitches()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sectorSeleccionado])

    return <>
        {datosEntidades && <FiltroSector
            nivelesDisponibles={datosEntidades}
            sectoresDisponibles={datosSectores}
            accionCorrecta={seleccionarSector}
        />}
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            {sectorSeleccionado && <Grid container justifyContent='space-between'>
                <Paper elevation={10} sx={{ padding: 2, overflowY: 'auto' }} >
                    {sectorSeleccionado.subsectores.map((subsectorData, indexSubsector) => {
                        return (
                            <Box key={subsectorData.id}>
                                <Typography
                                    key={`${subsectorData.id}-${indexSubsector}-nombre`}
                                    sx={{
                                        background: 'rgb(80, 192, 178)',
                                        padding: '5px',
                                        color: 'white',
                                    }}
                                    textAlign='center'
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
                                            id='id'
                                            titulo=''
                                            marcado={estadoSwitches[variable.nombre] ? true : false}
                                            accion={() => controlEstadoSwitches(variable.nombre)}
                                            name='boton'
                                            color='success'
                                        />
                                    </Box>
                                ))}
                            </Box>
                        )
                    })}
                </Paper>
            </Grid>}
        </Box>
    </>
}

export default DatosSectoriales