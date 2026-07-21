export interface EstablecimientoRequest {
    nit: string,
    razonSocial: string,
    descripcion: string,
    telefono: string,
    latitud: number,
    longitud: number,
    direccion: string,
    categoriaId: number,
    barrioId: number,
    imagen: string,
    osmId: string,
    horarios: horarios[]
}

export interface horarios {
    diaSemana: string,
    horaApertura: string,
    horaCierre: string,
    cerrado: boolean
}