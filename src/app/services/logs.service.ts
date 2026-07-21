import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Logs } from '../interfaces/logs/logs';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LogsService {

  private http = inject(HttpClient);

  private url = environment.url + 'Logs';

  constructor() { }

  GetLogs(): Observable<Logs[]>{
    return this.http.get<Logs[]>(this.url);
  }

  PostLogs(log : Logs): Observable<Logs>{
    return this.http.post<Logs>(this.url,log);
  }

  PutLogs(
    id: number,
    message: string,
    messageTemplate: string,
    level: string,
    timeStamp: string,
    exception: string,
    properties: string,
    log: Logs
  ) : Observable<Logs | string> {
    return this.http.put<Logs>(
      `${this.url}?Id=${id}&Message=${message}&MessageTemplate=${messageTemplate}&Level=${level}&TimeStamp=${timeStamp}&Exception=${exception}&Properties=${properties}`,
      log
    )
  }
}
