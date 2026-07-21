export interface Establecimiento {
    idEstablecimiento: number,
    nit: string,
    razonSocial: string,
    descripcion: string,
    telefono: string,
    lat: number,
    lon: number,
    direccion: string,
    imagen: string,
    idCategoria: number,
    nombreCategoria: string,
    idBarrio: number,
    nombreBario: string,
    horarios: HorariosList[],
    promedioCalificacion: number,
    totalCalificaciones: number,
    osmId: string
}

export interface HorariosList {
    idHorario: number,
    diaSemana: string,
    horaApertura: string,
    horaCierre: string,
    cerrado: boolean
}
