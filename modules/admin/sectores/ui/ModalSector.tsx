import React, { useEffect, useState } from 'react'
import {
  CrearEditarSectorConSubsectores,
  SectorCRUDType,
  SubsectorCRUDType,
  vistaType,
} from '../types/sectorCRUDTypes'
import { useAlerts, useSession } from '../../../../common/hooks'
import { useForm } from 'react-hook-form'
import { delay, InterpreteMensajes } from '../../../../common/utils'
import { Constantes } from '../../../../config'
import { imprimir } from '../../../../common/utils/imprimir'
import {
  Button,
  DialogActions,
  DialogContent,
  Grid,
  IconButton,
  Typography,
} from '@mui/material'
import {
  FormInputText,
  FormInputDropdownMultiple,
  optionType,
} from '../../../../common/components/ui/form'
import { AddCircleOutline, Delete } from '@mui/icons-material'
import { FormInputAutocomplete } from '../../../../common/components/ui/form/FormInputAutocomplete'
import { Icono } from '../../../../common/components/ui'

interface ModalSectorType {
  sector?: SectorCRUDType | null
  vistasData: vistaType[]
  accionCorrecta: () => void
  accionCancelar: () => void
}

export const ModalSector = ({
  sector,
  vistasData,
  accionCorrecta,
  accionCancelar,
}: ModalSectorType) => {
  const [loadingModal, setLoadingModal] = useState<boolean>(false)
  const [iconos, setIconos] = useState<Array<optionType>>([])
  const { Alerta } = useAlerts()
  const { sesionPeticion } = useSession()
  const [subsectores, setSubsectores] = useState<Array<SubsectorCRUDType>>(
    sector?.subsectores || []
  )

  const { handleSubmit, control, watch } =
    useForm<CrearEditarSectorConSubsectores>({
      defaultValues: {
        id: sector?.id,
        nombre: sector?.nombre || '',
        colorPrimario: sector?.colorPrimario || '#FFFFFF',
        colorSecundario: sector?.colorSecundario || '#FFFFFF',
        colorTerciario: sector?.colorTerciario || '#FFFFFF',
        subsectores:
          sector?.subsectores.map((subsector) => {
            const visualizacionesActualizadas = subsector.visualizaciones.map(
              (visualizacion) => visualizacion.codigo
            )
            return {
              ...subsector,
              visualizaciones: visualizacionesActualizadas,
            }
          }) || [],
      },
    })
  const guardarActualizarSectoresPeticion = async (
    data: CrearEditarSectorConSubsectores
  ) => {
    try {
      setLoadingModal(true)
      await delay(500)
      const { id, subsectores, ...datosSoloSector } = data
      const subsectoresTransformados = subsectores.map((subsector) => ({
        ...subsector,
        icono:
          //TODO: Encontrar una forma más optima de trabajar los iconos
          typeof subsector.icono === 'object' && 'value' in subsector.icono
            ? (subsector.icono as { value?: string; label?: string }).value ||
              ''
            : subsector.icono,
      }))

      const sectorConSubsectores = {
        ...datosSoloSector,
        subsectores: subsectoresTransformados,
      }

      const respuesta = await sesionPeticion({
        url: `${Constantes.baseUrl}/sector2${id ? `/${id}` : ''}`,
        method: !!id ? 'patch' : 'post',
        body: sectorConSubsectores,
      })

      Alerta({
        mensaje: InterpreteMensajes(respuesta),
        variant: 'success',
      })
      accionCorrecta()
    } catch (e) {
      imprimir('Error al crear o actualizar sector o subsectores:', e)
      Alerta({
        mensaje: `${InterpreteMensajes(e)}`,
        variant: 'error',
      })
    } finally {
      setLoadingModal(false)
    }
  }

  const mostrarIconos = async () => {
    const iconos = await import('material-icons/_data/versions.json')
    setIconos(
      Object.keys(iconos).map((value) => ({
        key: value,
        label: value,
        value: value,
      }))
    )
  }

  useEffect(() => {
    mostrarIconos().finally(() => {})
  }, [])

  return (
    <form onSubmit={handleSubmit(guardarActualizarSectoresPeticion)}>
      <DialogContent dividers>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <FormInputText
              id="nombre"
              name="nombre"
              label="Nombre"
              control={control}
              disabled={loadingModal}
              rules={{ required: 'Este campo es requerido' }}
              InputProps={{ style: { textTransform: 'uppercase' } }}
            />
          </Grid>
          <Grid item xs={12} sm={4} md={4} >
            <FormInputText
              id="colorPrimario"
              name="colorPrimario"
              label="Color Primario"
              control={control}
              disabled={loadingModal}
              type="colorPicker"
              rules={{
                required: 'Este campo es requerido',
                validate: (value) => {
                  if (value) {
                    const isHexColor = /^#([0-9A-Fa-f]{6})$/
                    return (
                      isHexColor.test(value) ||
                      'Debe ser un color hexadecimal válido ej: "#FFFFFF"'
                    )
                  }
                },
              }}
            />
          </Grid>
          <Grid item xs={12} sm={4} md={4}>
            <FormInputText
              id="colorSecundario"
              name="colorSecundario"
              label="Color Secundario"
              control={control}
              disabled={loadingModal}
              type="colorPicker"
              rules={{
                required: 'Este campo es requerido',
                validate: (value) => {
                  if (value) {
                    const isHexColor = /^#([0-9A-Fa-f]{6})$/
                    return (
                      isHexColor.test(value) ||
                      'Debe ser un color hexadecimal válido ej: "#FFFFFF"'
                    )
                  }
                },
              }}
            />
          </Grid>
          <Grid item xs={12} sm={4} md={4}>
            <FormInputText
              id="colorTerciario"
              name="colorTerciario"
              label="Color Terciario"
              control={control}
              disabled={loadingModal}
              type="colorPicker"
              rules={{
                required: 'Este campo es requerido',
                validate: (value) => {
                  if (value) {
                    const isHexColor = /^#([0-9A-Fa-f]{6})$/
                    return (
                      isHexColor.test(value) ||
                      'Debe ser un color hexadecimal válido ej: "#FFFFFF"'
                    )
                  }
                },
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="h6" sx={{ mt: 2 }}>
              Subsectores
            </Typography>
            <Button
              variant="outlined"
              onClick={() => {
                setSubsectores([
                  ...subsectores,
                  {
                    nombre: '',
                    icono: '',
                    visualizaciones: [],
                  },
                ])
              }}
              startIcon={<AddCircleOutline />}
              sx={{ my: 1 }}
              disabled={loadingModal}
            >
              Agregar Subsector
            </Button>
          </Grid>
          {subsectores.map((subsector, index) => {
            const iconoSeleccionado = watch(`subsectores.${index}.icono`) as
              | string
              | { key?: string; label: string; value: string }
            return (
              <Grid
                container
                spacing={2}
                key={subsector?.id}
                sx={{ mb: 2, p: 2, borderRadius: 1 }}
              >
                <Grid item xs={12} sm={12} md={4}>
                  <FormInputText
                    id={`subsectores.${index}.nombre`}
                    name={`subsectores.${index}.nombre`}
                    label="Nombre"
                    control={control}
                    rules={{ required: 'Campo requerido' }}
                    disabled={loadingModal}
                  />
                </Grid>
                <Grid item xs={12} sm={5} md={4}>
                  <FormInputAutocomplete
                    id={`subsectores.${index}.icono`}
                    name={`subsectores.${index}.icono`}
                    control={control}
                    label="Icono"
                    disabled={loadingModal}
                    freeSolo
                    newValues
                    forcePopupIcon
                    options={iconos}
                    getOptionLabel={(option) => option.label}
                    InputProps={{
                      startAdornment: iconoSeleccionado && (
                        <Icono sx={{ ml: 1 }} color="inherit">
                          {typeof iconoSeleccionado === 'object'
                            ? iconoSeleccionado.label
                            : iconoSeleccionado}
                        </Icono>
                      ),
                    }}
                    renderOption={(option) => (
                      <>
                        <Icono color="secondary" sx={{ mr: 1 }}>
                          {option.label}
                        </Icono>
                        {option.label}
                      </>
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <FormInputDropdownMultiple
                    id={`subsectores.${index}.visualizaciones`}
                    name={`subsectores.${index}.visualizaciones`}
                    control={control}
                    label="Vistas"
                    options={vistasData.map((vista) => ({
                      key: vista.id,
                      value: vista.codigo,
                      label: vista.nombre,
                    }))}
                    rules={{ required: 'Este campo es requerido' }}
                  />
                </Grid>
                <Grid
                  item
                  xs={12}
                  sm={1}
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <IconButton
                    color="error"
                    onClick={() => {
                      subsectores.splice(index, 1)
                      setSubsectores([...subsectores])
                    }}
                    disabled={loadingModal}
                    size="small"
                  >
                    <Delete sx={{ fontSize: 30 }} />
                  </IconButton>
                </Grid>
              </Grid>
            )
          })}
        </Grid>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'start-end', px: 3 }}>
        <Button
          variant="outlined"
          onClick={accionCancelar}
          disabled={loadingModal}
        >
          Cancelar
        </Button>
        <Button variant="contained" type="submit" disabled={loadingModal}>
          Guardar
        </Button>
      </DialogActions>
    </form>
  )
}
