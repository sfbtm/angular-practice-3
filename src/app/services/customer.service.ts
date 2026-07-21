import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { Customer } from '../interfaces/customer/customer';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
 private http = inject(HttpClient);
 private url = environment.url + 'Customer';

  constructor() { }

  GetCustomer(): Observable<Customer[]>{
    return this.http.get<Customer[]>(`${this.url}`)
  }

  PutCustomer(customer : Customer) : Observable<Customer | string>{
    return this.http.put<Customer | string>(`${this.url}`, customer)
  }

  PostCustomer(customer: Customer) : Observable<Customer>{
    return this.http.post<Customer>(`${this.url}`,customer)
  }

  DeleteCustomer(id: number) : Observable<Customer>{
    return this.http.delete<Customer>(`${this.url}${id}`)
  }

}
