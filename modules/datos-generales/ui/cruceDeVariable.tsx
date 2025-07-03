import React, { useEffect, useState } from "react"
import { PeticionNivelType, SectorType } from "../types/sectorTypes"
import FiltroCruceDeVariable from "./filtroCruceDeVariable"
import { useAlerts } from "../../../common/hooks"
import { Servicios } from "../../../common/services"
import { Constantes } from "../../../config"
import { imprimir } from "../../../common/utils/imprimir"
import { InterpreteMensajes } from "../../../common/utils"
import { Box, Grid, Paper, Typography } from "@mui/material"
import { CustomSwitch } from "../../../common/components/ui/botones/CustomSwitch"

const CruceDeVariable = () => {
    const [datosEntidades, setDatosEntidades] = useState<PeticionNivelType>()
    const [datosSectores, setDatosSectores] = useState<SectorType[]>([])
    const [sectorSeleccionadoA, setSectorSeleccionadoA] = useState<SectorType>()
    const [sectorSeleccionadoB, setSectorSeleccionadoB] = useState<SectorType>()
    const [unicoSectorSeleccionado, setUnicoSectorSeleccionado] = useState<SectorType>()
    const [mostrarSideBar, setMostrarSideBar] = useState<boolean>(false)
    const [estadoSwitches, setEstadoSwitches] = useState<{
        [key: string]: { codigoGrafica: string; estado: boolean }
    }>({})
    // const [estadoGraficos, setEstadoGraficos] = useState<{
    //     [ket: string]: GraficoSeleccionado
    // }>({})
    const { Alerta } = useAlerts()

    const seleccionarAmbosSectores = (sectorA: string, sectorB: string, repetido: boolean) => {
        setSectorSeleccionadoA(undefined)
        setSectorSeleccionadoB(undefined)
        setUnicoSectorSeleccionado(undefined)
        if (repetido) {
            setUnicoSectorSeleccionado(datosSectores.find((sector) => sector.id === sectorA || sectorB))
        } else {
            const subsectoresA = datosSectores.find((sector) => sector.id === sectorA)
            const subsectoresB = datosSectores.find((sector) => sector.id === sectorB)
            if (subsectoresA && subsectoresB) {
                // Si ambos sectores se encontraron, selecciona ambos
                setUnicoSectorSeleccionado([subsectoresA, subsectoresB]);
            }
        }
        setMostrarSideBar(true)
        setEstadoSwitches({})
    }
    const muestraDeSubsector = (sectorDeEntrada: SectorType): React.ReactNode => {
        return (
            <>
                {sectorDeEntrada.subsectores.map((subsector, indexSubsector) => {
                    return (
                        <Box key={`${sectorDeEntrada.id}-${indexSubsector}-sectorA`} >
                            <Typography key={`${subsector.id}-nombre`} sx={{
                                background: 'rgb(80, 192, 178)',
                                padding: '5px',
                                color: 'white',
                            }}>
                                {subsector.nombre}
                            </Typography>
                            {subsector.variables.map((variable, indexVariable) => (
                                <Box key={`${variable.nombre}-${indexVariable}-variables`} display="flex" justifyContent="space-between">
                                    <Typography>{variable.nombre}</Typography>
                                    <CustomSwitch
                                        id="id"
                                        titulo=""
                                        marcado={estadoSwitches[variable.nombre]?.estado || false}
                                        accion={() => constrolEstadoSwitches(variable.nombre)}
                                        name="boton"
                                        color="success"
                                    />
                                </Box>
                            ))}
                        </Box>
                    )
                })}
            </>
        )

    }
    const inicioEstadoSwitches = () => {
        const iniciarEstadoSwitches: {
            [key: string]: { codigoGrafica: string; estado: boolean }
        } = {}
        unicoSectorSeleccionado?.subsectores.forEach((subsector) => {
            subsector.variables.forEach((variable) => {
                iniciarEstadoSwitches[variable.nombre] = {
                    codigoGrafica: variable.codigoGrafica,
                    estado: false,
                }
            })
        })
        setEstadoSwitches(iniciarEstadoSwitches)
    }
    const constrolEstadoSwitches = (id: string) => {
        const estaActivo = estadoSwitches[id].estado
        const activos = Object.values(estadoSwitches).filter((estado) => estado.estado === true).length
        if (!estaActivo && activos >= 2) {
            Alerta({ mensaje: 'Solo se puede activar 2 variables', variant: 'warning' })
            return
        }
        setEstadoSwitches((prevEstado) => ({
            ...prevEstado, [id]: { ...prevEstado[id], estado: !estaActivo },
        }))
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
                url: `${Constantes.baseUrl}/sector2/subsectores-variables-sbvariables-cruce-variable`,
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
                    accionCorrecta={seleccionarAmbosSectores}
                />
            )}
            {mostrarSideBar && (<Grid container justifyContent="space-around" spacing={3}>
                <Grid item md={3} xs={12}>
                    <Paper elevation={10} sx={{ padding: 2, width: 'auto', height: { md: '75vh', xs: 'auto' }, overflow: 'auto' }}>
                        {sectorDeEntrada.subsectores.map((subsector, indexSubsector) => {
                            (
                                <Box key={`${sectorDeEntrada.id}-${indexSubsector}-sectorA`} >
                                    <Typography key={`${subsector.id}-nombre`} sx={{
                                        background: 'rgb(80, 192, 178)',
                                        padding: '5px',
                                        color: 'white',
                                    }}>
                                        {subsector.nombre}
                                    </Typography>
                                    {subsector.variables.map((variable, indexVariable) => (
                                        <Box key={`${variable.nombre}-${indexVariable}-variables`} display="flex" justifyContent="space-between">
                                            <Typography>{variable.nombre}</Typography>
                                            <CustomSwitch
                                                id="id"
                                                titulo=""
                                                marcado={estadoSwitches[variable.nombre]?.estado || false}
                                                accion={() => constrolEstadoSwitches(variable.nombre)}
                                                name="boton"
                                                color="success"
                                            />
                                        </Box>
                                    ))}
                                </Box>
                            )
                        })}
                    </Paper>
                </Grid>
                <Grid item md={9} xs={12}>
                    <>GRAFICO</>
                </Grid>
            </Grid>)}

        </>
    )
}

export default CruceDeVariable