export interface RequestResponse<T> {
    success: boolean,
    mensaje: string,
    detalle: T | null
}
