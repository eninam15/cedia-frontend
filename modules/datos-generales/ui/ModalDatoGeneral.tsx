import { useState } from "react"
import { NivelType } from "../../admin/entidades/types/entidadesCRUDTypes"
import { CreaEtidatDatoGeneralType, DatoGeneralCRUDType } from "../types/datoGeneralCRUDType"
import { useAlerts, useSession } from "../../../common/hooks"
import { useForm } from "react-hook-form"
import { delay, InterpreteMensajes } from "../../../common/utils"
import { Constantes } from "../../../config"
import { imprimir } from "../../../common/utils/imprimir"
import { Box, Button, DialogActions, DialogContent, Grid, Typography } from "@mui/material"
import { FormInputDropdown, FormInputDropdownMultiple, FormInputText } from "../../../common/components/ui/form"
import ProgresoLineal from "../../../common/components/ui/progreso/ProgresoLineal"

export interface ModalDatoGeneralType {
    datoGeneral?: DatoGeneralCRUDType | undefined | null
    niveles: NivelType[]
    accionCorrecta: () => void
    accionCancelar: () => void
}

const tipo: {id: string, nombre: string}[] = [
    {
        id: '1',
        nombre: 'Texto',
    },
    {
        id: '2',
        nombre: 'Numero',
    },
    {
        id: '3',
        nombre: 'Fecha',
    },
]

export const VistaModalDatoGeneral = ({
    datoGeneral, niveles, accionCorrecta, accionCancelar
}: ModalDatoGeneralType) => {
    const [loadingModal, setLoadingModal] = useState<boolean>(false)
    const { Alerta } = useAlerts()
    const { sesionPeticion } = useSession()

    const { handleSubmit, control } = useForm<CreaEtidatDatoGeneralType>({
        defaultValues: {
            id: datoGeneral?.id,
            nombre: datoGeneral?.nombre,
            estado: datoGeneral?.estado,
            tipo: datoGeneral?.tipo,
            niveles: datoGeneral?.niveles
        }
    })

    const guardarActualizarDatoGeneral = async (data: CreaEtidatDatoGeneralType) => {
        await guardarActualizarDatosGeneralesPeticion(data)
    }

    const guardarActualizarDatosGeneralesPeticion = async (
        datoGeneral: CreaEtidatDatoGeneralType
    ) => {
        try {
            setLoadingModal(true)
            await delay(1000)
            const respuesta = await sesionPeticion({
                url: `${Constantes.baseUrl}/datoGeneral2/${datoGeneral.id ? `/${datoGeneral.id}` : ''}`,
                method: !!datoGeneral.id ? 'patch' : 'post',
                body: {
                    ...datoGeneral,
                }

            })
            Alerta({
                mensaje: InterpreteMensajes(respuesta),
                variant: 'success',
            })
            accionCorrecta()
        } catch (e) {
            imprimir(`Error al crear o actualizar usuario: `, e)
            Alerta({ mensaje: `${InterpreteMensajes(e)}`, variant: 'error' })
        } finally {
            setLoadingModal(false)
        }
    }

    return (
        <form onSubmit={handleSubmit(guardarActualizarDatoGeneral)}>
            <DialogContent dividers>
                <Grid container direction={'column'} justifyContent="space-evenly">
                    <Box height={'5px'} />
                    <Typography sx={{ fontWeight: '600' }} variant={'subtitle2'}>
                        Datos personales
                    </Typography>
                    <Box height={'20px'} />
                    <Grid container direction="row" spacing={{ xs: 2, sm: 1, md: 2 }}>
                        <Grid item xs={12} sm={12} md={12}>
                            <FormInputDropdownMultiple
                                id={'roles'}
                                name="tipo"
                                control={control}
                                label="Tipo"
                                disabled={loadingModal}
                                options={tipo.map((nivel) => ({
                                    key: nivel.id,
                                    value: nivel.id,
                                    label: nivel.nombre,
                                }))}
                                rules={{ required: 'Este campo es requerido' }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={12} md={12}>
                            <FormInputDropdown
                                id={'roles'}
                                name="niveles"
                                control={control}
                                label="Niveles"
                                disabled={loadingModal}
                                options={niveles.map((nivel) => ({
                                    key: nivel.id,
                                    value: nivel.id,
                                    label: nivel.nombre,
                                }))}
                                rules={{ required: 'Este campo es requerido' }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={12} md={12}>
                            <FormInputText
                                id={'correoElectronico'}
                                control={control}
                                name="nombre"
                                label="Correo electrónico"
                                disabled={loadingModal}
                                rules={{ required: 'Este campo es requerido' }}
                            />
                        </Grid>
                    </Grid>
                    <Box height={'20px'} />
                    <ProgresoLineal mostrar={loadingModal} />
                </Grid>
            </DialogContent>
            <DialogActions
                sx={{
                    my: 1,
                    mx: 2,
                    justifyContent: {
                        lg: 'flex-end',
                        md: 'flex-end',
                        xs: 'center',
                        sm: 'center',
                    },
                }}
            >
                <Button
                    variant={'outlined'}
                    disabled={loadingModal}
                    onClick={accionCancelar}
                >
                    Cancelar
                </Button>
                <Button variant={'contained'} disabled={loadingModal} type={'submit'}>
                    Guardar
                </Button>
            </DialogActions>
        </form>
    )
}