import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Establecimiento } from '../interfaces/establecimiento/establecimiento';
import { Observable } from 'rxjs';
import { EstablecimientoRequest } from '../interfaces/establecimiento/establecimiento-request';
import { RequestResponse } from '../interfaces/response';

@Injectable({
  providedIn: 'root'
})
export class EstablecimientoService {

  private http = inject(HttpClient);
  private url = environment.url + 'establecimientos'

  constructor() { }

  GetEstablecimientos(nit: string,
    razonSocial: string, 
    terceroId: string)
    : Observable<RequestResponse<Establecimiento[]>>{

    const endpoint = `${this.url}/listarEstablecimientos?nit=${nit}&razonSocial=${razonSocial}&terceroId=${terceroId}`;

    return this.http.get<RequestResponse<Establecimiento[]>>(`${endpoint}`)
  }

  PostEstablecimiento( establecimiento: EstablecimientoRequest ) : Observable<RequestResponse<null>>{
    return this.http.post<RequestResponse<null>>(`${this.url}/crearEstablecimiento`,establecimiento)
  }

  PutEstablecimiento( establecimiento : EstablecimientoRequest ) : Observable<RequestResponse<null>> {
    return this.http.put<RequestResponse<null>>(`${this.url}/crearEstablecimiento`,establecimiento)
  }


}
