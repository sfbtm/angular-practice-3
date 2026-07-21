import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { LoginSuccess } from '../interfaces/login/login-response';
import { LoginRequest } from '../interfaces/login/login-request';
import { Observable } from 'rxjs';
import { RequestResponse } from '../interfaces/response';
import { Logout } from '../interfaces/login/logout';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

    private http = inject(HttpClient);
    private url = environment.url + 'login';
    private logoutUrl = environment.url + 'logout'

  constructor() { }

  PostLogin(login : LoginRequest) : Observable<RequestResponse<LoginSuccess>>{

      return this.http.post<RequestResponse<LoginSuccess>>(this.url, login)
  }

  PostLogout(refreshToken : string) : Observable<RequestResponse<LoginSuccess>>{
    return this.http.post<RequestResponse<LoginSuccess>>(`${this.logoutUrl}`, refreshToken)
  }

}

