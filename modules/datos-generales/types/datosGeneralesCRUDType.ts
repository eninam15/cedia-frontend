export interface NivelCRUDType {
    id: string
    codigo: string
}

export interface DatoGeneralCRUDType {
    id: string
    estado: string
    nombre: string
    tipo: string
    niveles: NivelCRUDType[]
}