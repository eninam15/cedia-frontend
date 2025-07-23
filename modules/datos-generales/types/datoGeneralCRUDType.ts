
export interface NivelCRUDType {
    id: string
    codigo: string
    nombre: string
}

export interface DatoGeneralCRUDType {
    id: string
    estado: string
    nombre: string
    tipo: string
    niveles: NivelCRUDType[]
}

export interface CreaEtidatDatoGeneralType {
    id?: string
    nombre?: string
    estado: string
    tipo: string
    niveles: NivelCRUDType[]
}

export interface TipoDeDatoType {
    id: string 
    codigo: string
    nombre: string
}


//  [
//       {
//         estado: 'ACTIVO',
//         id: '1',
//         nombre: 'Categoria',
//         tipo: 'STR',
//         niveles: [ { id: '1', codigo: 'GAD' }, { id: '2', codigo: 'GAM' } ]
//       },
//       {
//         estado: 'ACTIVO',
//         id: '2',
//         nombre: 'Población Urbana',
//         tipo: 'Demográfico',
//         niveles: [ { id: '3', codigo: 'GAD' } ]
//       }
//     ],
