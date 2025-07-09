import { useForm } from 'react-hook-form'
import { FormInputDropdown } from '../../../common/components/ui/form'
import { Grid, Box } from '@mui/material'
import { FormInputAutocomplete } from '../../../common/components/ui/form/FormInputAutocomplete'
import { useEffect, useState } from 'react'
import {
  SectorType,
  PeticionNivelType,
  OpcionCodigoMefpType,
} from '../types/sectorTypes'
import { EntidadType } from '../../admin/entidades/types/entidadesCRUDTypes'

export interface FiltroSectorType {
  nivelesDisponibles: PeticionNivelType
  sectoresDisponibles: SectorType[]
  sectoresComparativaDisponibles: SectorType[]
  accionCorrecta: (
    id: string,
    nivel: string,
    entidadA?: EntidadSeleccionadaType,
    entidadB?: EntidadSeleccionadaType
  ) => void
}

export interface FiltroComparativaType {
  filtro: string
  codigoMefpA: OpcionCodigoMefpType | null
  codigoMefpB: OpcionCodigoMefpType | null
  codigoNivel: string
  codigoSector: string
}

export interface Filtro {
  id: string
  nombre: string
}

export interface EntidadSeleccionadaType {
  id: string
  nombre: string
}

const FiltroComparativa = ({
  nivelesDisponibles,
  sectoresDisponibles,
  sectoresComparativaDisponibles,
  accionCorrecta,
}: FiltroSectorType) => {
  const [entidades, setEntidades] = useState<EntidadType[]>([])
  const [entidadesB, setEntidadesB] = useState<EntidadType[]>([])
  const [contenedorSectoresDisponibles, setContenedorSectoresDisponibles] =
    useState<SectorType[]>([])
  const [filtrosDatas, setFiltrosDatas] = useState<Filtro[]>([])
  const [estadoEntidades, setEstadoEntidades] = useState<boolean>(true)
  const { control, watch, getValues, setValue } =
    useForm<FiltroComparativaType>({
      defaultValues: {
        codigoNivel: nivelesDisponibles[0]?.nombre,
        codigoMefpA: null,
        codigoMefpB: null,
        filtro: filtrosDatas[0]?.nombre,
      },
    })
  const opcionesFiltroData = {
    GAD: {
      codigo: 'GAD',
      filtros: [
        { id: '1', nombre: 'Entre 2 gobiernos' },
        { id: '2', nombre: 'Entre todos los GADs' },
      ],
    },
    GAIOC: {
      codigo: 'GAIOC',
      filtros: [
        { id: '1', nombre: 'Entre 2 Gobiernos' },
        { id: '2', nombre: 'Entre todos los GAIOCs' },
      ],
    },
    GAM: {
      codigo: 'GAM',
      filtros: [
        { id: '1', nombre: 'Entre 2 gobiernos' },
        {
          id: '2',
          nombre: 'Entre municipios agrupados según categoría municipal',
        },
        { id: '3', nombre: 'Entre municipios agrupados por departamento' },
      ],
    },
    GAR: {
      codigo: 'GAR',
      filtros: [
        { id: '1', nombre: 'Entre 2 Gobiernos' },
        { id: '2', nombre: 'Entre Todos Los GADs' },
      ],
    },
  }

  const filtroCodigoNivelWatch: string = watch('codigoNivel')
  const filtroCodigoSectorWatch: string = watch('codigoSector')
  const filtroCodigoMefpAWatch: OpcionCodigoMefpType | null =
    watch('codigoMefpA')
  const filtroFiltroWatch: string = watch('filtro')
  const valorCodigoNivelGetValues: string = getValues('codigoNivel')

  useEffect(() => {
    const codigoNivel = valorCodigoNivelGetValues
    const entidadesEncontradas = Object.values(nivelesDisponibles).find(
      (nivel) => nivel.codigo === valorCodigoNivelGetValues
    )
    if (entidadesEncontradas) {
      setEntidades(entidadesEncontradas?.entidades)
    }
    const filtroEncontrado = Object.values(opcionesFiltroData).find(
      (filtro) => filtro.codigo === codigoNivel
    )
    if (filtroEncontrado) {
      setFiltrosDatas(filtroEncontrado?.filtros)
    }
    setEstadoEntidades(true)
    setValue('filtro', '')
    setValue('codigoMefpA', null)
    setValue('codigoMefpB', null)
    setValue('codigoSector', '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroCodigoNivelWatch])

  useEffect(() => {
    const codigoMefpA = getValues('codigoMefpA')
    const codigoMefpB = getValues('codigoMefpB')
    const codigoSector = getValues('codigoSector')
    // if (!codigoMefpA || !codigoMefpB) return
    // const verificacion =
    // Object.keys(codigoMefpA).length > 0 && Object.keys(codigoMefpB).length > 0

    if (codigoMefpA || codigoMefpB || codigoSector) {
      console.log('==============================================')
      console.log(codigoSector)
      console.log('==============================================')
      accionCorrecta(
        codigoSector,
        valorCodigoNivelGetValues,
        { id: codigoMefpA?.key || '', nombre: codigoMefpA?.value || '' },
        { id: codigoMefpB?.key || '', nombre: codigoMefpB?.value || '' }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroCodigoSectorWatch, getValues('codigoSector')])

  useEffect(() => {
    if (getValues('filtro') !== '2' && getValues('filtro') !== '3') {
      setEstadoEntidades(true)
      setContenedorSectoresDisponibles(sectoresComparativaDisponibles)
    } else {
      setContenedorSectoresDisponibles(sectoresDisponibles)
      setEstadoEntidades(false)
    }
    setValue('codigoMefpA', null)
    setValue('codigoMefpB', null)
    setValue('codigoSector', '')
    accionCorrecta('', '', undefined, undefined)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroFiltroWatch])

  useEffect(() => {
    if (filtroCodigoMefpAWatch) {
      const filteredEntitiesB = entidades.filter(
        (entityB) => entityB.id !== filtroCodigoMefpAWatch.key
      )
      setEntidadesB([...filteredEntitiesB])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroCodigoMefpAWatch])

  return (
    <>
      <Box
        sx={{
          padding: 2,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
        }}
      >
        <Grid container spacing={2} justifyContent="center">
          <Grid item xs={11} sm={4} md={2}>
            <FormInputDropdown
              id="codigoNivel"
              name="codigoNivel"
              label="Nivel de Gobierno"
              control={control}
              options={Object.values(nivelesDisponibles).map((nivel) => ({
                key: nivel.codigo,
                value: nivel.codigo,
                label: nivel.nombre,
              }))}
            />
          </Grid>
          <Grid item xs={11} sm={4} md={2}>
            <FormInputDropdown
              id="filtroParaEntidades"
              name="filtro"
              label="Filtro"
              control={control}
              disabled={!valorCodigoNivelGetValues}
              options={Object.values(filtrosDatas).map((filtro) => ({
                key: filtro.id,
                value: filtro.id,
                label: filtro.nombre,
              }))}
            />
          </Grid>
          {estadoEntidades && (
            <>
              <Grid item xs={11} sm={4} md={2}>
                <FormInputAutocomplete
                  id="codigoMefpA"
                  name="codigoMefpA"
                  label="Gobierno Autonomo A"
                  control={control}
                  options={entidades
                    .filter(
                      (valor) => valor.id !== getValues('codigoMefpB.key')
                    )
                    .map((entidad) => ({
                      key: entidad.id,
                      value: entidad.nombre,
                      label: `${entidad.codigoMefp}-${entidad.nombre}`,
                    }))}
                  getOptionLabel={(opcion) => opcion.label}
                  renderOption={(opcion) => <>{opcion.label}</>}
                  // disabled={!valorCodigoNivelGetValues}
                  isOptionEqualToValue={(opcion, valor) =>
                    opcion.value === valor.value
                  }
                />
              </Grid>
              <Grid item xs={11} sm={4} md={2}>
                <FormInputAutocomplete
                  id="codigoMefpB"
                  name="codigoMefpB"
                  label="Gobierno Autonomo B"
                  control={control}
                  options={entidades
                    .filter(
                      (valor) => valor.id !== getValues('codigoMefpA.key')
                    )
                    .map((entidad) => ({
                      key: entidad.id,
                      value: entidad.nombre,
                      label: `${entidad.codigoMefp}-${entidad.nombre}`,
                    }))}
                  getOptionLabel={(opcion) => opcion.label}
                  renderOption={(opcion) => <>{opcion.label}</>}
                  // disabled={!filtroCodigoMefpAWatch}
                  isOptionEqualToValue={(opcion, valor) =>
                    opcion.value === valor.value
                  }
                />
              </Grid>
            </>
          )}
          <Grid item xs={11} sm={4} md={2}>
            <FormInputDropdown
              id="codigoSector"
              name="codigoSector"
              label="Sectores"
              control={control}
              options={contenedorSectoresDisponibles.map((sector) => ({
                key: sector.id,
                value: sector.id,
                label: sector.nombre,
              }))}
            />
          </Grid>
        </Grid>
      </Box>
    </>
  )
}

export default FiltroComparativa
