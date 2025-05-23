import { useForm } from "react-hook-form"
import { FormInputDropdown } from "../common/components/ui/form"
import { Grid } from "@mui/material"
import { CustomOptionType, FormInputAutocomplete } from "../common/components/ui/form/FormInputAutocomplete"


export interface NivelType {
  id: string
  codigo: string
  nombre: string
}

export interface CategoriaNivelType {
    id: string
    codigoMefp: string
    nombre: string
}

export interface FichaType {
    id: string
    nombreFicha: string
}



const NivelForm = () => {
    const  nivelesData: NivelType[] = [
        {id: '1',codigo: 'dpto', nombre:'Departamental'},
        {id: '2',codigo: 'munc', nombre:'Municipal'},
        {id: '3',codigo: 'reg', nombre:'Regional'},
        {id: '4',codigo: 'gaioc', nombre:'Gobiernos Autonomos'},
    ]
  
    const { control} = useForm<NivelType>({
        defaultValues:{
            id: '1',
            codigo: 'dpto',
            nombre: 'Departamental'
        },
    })
    return <>
        <FormInputDropdown
            id='id'
            name='codigo'
            label='Nivel de Gobierno'
            control={control}
            options={
            nivelesData.map((nivel)=>({
                key: nivel.id,
                value: nivel.codigo,
                label: nivel.nombre
             }))
            }
            
        />
    </>
}


const PertenecientesACodigoMefp = () => {
    const  codigoMefpData: CategoriaNivelType[] = [
        {id: '1',codigoMefp: '901', nombre:'Chuquisaca'},
        {id: '2',codigoMefp: '902', nombre:'La Paz'},
        {id: '3',codigoMefp: '903', nombre:'Regional'},
        {id: '4',codigoMefp: '904', nombre:'Cochabamba'},
        {id: '5',codigoMefp: '905', nombre:'Oruro'},
        {id: '6',codigoMefp: '906', nombre:'Potosi'},
        {id: '7',codigoMefp: '907', nombre:'Tarija'},
        {id: '8',codigoMefp: '908', nombre:'Santa Cruz'},
        {id: '9',codigoMefp: '909', nombre:'Beni'},
    ]

    const {control, getValues} = useForm<CategoriaNivelType>({
        defaultValues:{
            id: '',
            codigoMefp: '',
            nombre: ''
        }
    })

    return <>
        <FormInputAutocomplete
            id='id'
            name='codigoMefp'
            label="Gobierno Autonomo"
            control={control}
            options={codigoMefpData.map((gobierno) => ({
                key: gobierno.id,
                value: gobierno.codigoMefp,
                label: `${gobierno.codigoMefp} - ${gobierno.nombre}`
            }))}
            getOptionLabel={(opcion)=>opcion.label}
            renderOption={(opcion)=><>{opcion.label}</>}
            
        />
    </>
  
} 

const ListaSector = () =>{

    const fichasData: FichaType[] = [
        {id:'1',nombreFicha:'Ficha Datos Fiscales'},
        {id:'2',nombreFicha:'Ficha de Materia de Genero'},
        {id:'3',nombreFicha:'Ficha de Materia de Derechos Sexuales y Reproductivos'},
        {id:'4',nombreFicha:'Ficha de Datos Departamentales'},
    ]


    const { handleSubmit,control, getValues } = useForm<FichaType>({
        defaultValues:{
            id: '1',
            nombreFicha: 'Ficha Datos Ficales'
        }
    })

    return <>
        <FormInputDropdown
            id='id'
            name='id'
            label='Sector'
            control={control}
            options={fichasData.map((ficha)=>({
                key: ficha.id,
                value: ficha.id,
                label: ficha.nombreFicha
            }))}   
        />
    </>
}

const Sector = () => {
    return<>

        <Grid container direction={'row'} spacing={2}>
            <Grid item lg={4} md={4} sm={2}> 
                <NivelForm />
            </Grid>
            <Grid item lg={4} md={4} sm={2}>
                <PertenecientesACodigoMefp/>
            </Grid>
            <Grid item lg={4} md={4} sm={2}>
                <ListaSector/>
            </Grid>
        </Grid>
    </>
}


export default Sector
