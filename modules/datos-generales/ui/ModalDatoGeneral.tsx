import { useState } from "react"
import { NivelType } from "../../admin/entidades/types/entidadesCRUDTypes"
import { CreaEtidatDatoGeneralType, DatoGeneralCRUDType, TipoDeDatoType } from "../types/datoGeneralCRUDType"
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
    tipoDatos: TipoDeDatoType[]
    accionCorrecta: () => void
    accionCancelar: () => void
}

export const VistaModalDatoGeneral = ({
    datoGeneral, niveles, tipoDatos, accionCorrecta, accionCancelar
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
            niveles: datoGeneral?.niveles.map((nivel) => nivel.codigo)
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
            const {id, ...datos } = datoGeneral
            const respuesta = await sesionPeticion({
                url: `${Constantes.baseUrl}/datoGeneral2${id ? `/${id}` : ''}`,
                method: !!datoGeneral.id ? 'patch' : 'post',
                body: {
                        ...datos,
                    },
                }
            )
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
                            <FormInputDropdown
                                id={'tipo'}
                                name="tipo"
                                control={control}
                                label="Tipo"
                                disabled={loadingModal}
                                options={tipoDatos.map((tipo) => ({
                                    key: tipo.id,
                                    value: tipo.codigo,
                                    label: tipo.nombre
                                }))}
                                rules={{ required: 'Este campo es requerido' }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={12} md={12}>
                            <FormInputDropdownMultiple
                                id={'niveles'}
                                name="niveles"
                                control={control}
                                label="Nivel"
                                disabled={loadingModal}
                                options={niveles.map((nivel) => ({
                                    key: nivel.id,
                                    value: nivel.codigo,
                                    label: nivel.nombre,
                                }))}
                                rules={{ required: 'Este campo es requerido' }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={12} md={12}>
                            <FormInputText
                                id={'nombre'}
                                control={control}
                                name="nombre"
                                label="Nombre"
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