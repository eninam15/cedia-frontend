import { Box, Grid } from "@mui/material"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { useDebouncedCallback } from "use-debounce"
import { FormInputDropdownMultiple, FormInputText } from "../../../common/components/ui/form"
import { NivelType } from "../types/datoGeneralCRUDType"

export interface FiltroNivelType {
    datoGeneral: string
    niveles: string[]
}

export interface FiltroModalDatosGeneralesType {
    nivelesDisponibles: NivelType[]
    filtroNiveles: string[]
    filtroDatoGeneral: string
    accionCorrecta: (filtro: FiltroNivelType) => void
    accioncerrar: () => void
}

export const FitroDatosGenerales = ({ nivelesDisponibles, filtroNiveles, filtroDatoGeneral, accionCorrecta }: FiltroModalDatosGeneralesType) => {
    const { control, watch } = useForm<FiltroNivelType>({
        defaultValues: {
            datoGeneral: filtroDatoGeneral,
            niveles: filtroNiveles
        }
    })

    const filttroDatoGenrealWatch: string = watch('datoGeneral')
    const filtroNivelesWatch: string[] = watch('niveles')

    const debounced = useDebouncedCallback(
        (filtros: FiltroNivelType) => {
            accionCorrecta(filtros)
        },
        1000
    )

    const actualizacionFiltros = (filtros: FiltroNivelType) => {
        debounced(filtros)
    }

    useEffect(() => {
        actualizacionFiltros({
            datoGeneral: filttroDatoGenrealWatch,
            niveles: filtroNivelesWatch
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filttroDatoGenrealWatch, filtroNivelesWatch])

    return (
        <Box sx={{ pl: 1, pr: 1, pt: 1 }}>
            <Grid container direction="row" spacing={{ xs: 2, sm: 1, md: 2 }}>
                <Grid item xs={12} sm={12} md={4}>
                    <FormInputText
                        id={'nombre'}
                        name="datoGeneral"
                        control={control}
                        label={'Dato General'}
                        bgcolor={'background.paper'}
                        clearable
                    />
                </Grid>
                <Grid item xs={12} sm={12} md={4}>
                    <FormInputDropdownMultiple
                        id={'roles'}
                        name="niveles"
                        control={control}
                        label="Niveles"
                        bgcolor={'background.paper'}
                        options={nivelesDisponibles.map((nivel) => ({
                            key: nivel.id,
                            value: nivel.id,
                            label: nivel.codigo,
                        }))}
                    />
                </Grid>
            </Grid>
        </Box>
    )
}

export { NivelType }
