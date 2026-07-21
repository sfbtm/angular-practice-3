import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Customer } from 'src/app/interfaces/customer/customer';
import { CustomerService } from 'src/app/services/customer.service';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.css']
})
export class CustomerComponent implements OnInit {
  private customerService = inject(CustomerService);
  private formBuild = inject(FormBuilder);
  private loginService = inject(LoginService);

  // lista de clientes
  public customerList: Customer[] = [];


  public formCustomer: FormGroup = this.formBuild.group({
    customerId: [],
    name: []
  })


  // metodo que se ejecuta al iniciar
  ngOnInit(): void {
    this.getCustomer();
  }

  //metodo para traer clientes del api
  getCustomer() {
    this.customerService.GetCustomer().subscribe({
      next: (value) => {
        this.customerList = value;
      }
    })
  }

  PostCustomer() {
    this.customerService.PostCustomer(this.formCustomer.value).subscribe({
      next: (value) => {
        alert(value.name)
      },
    })
  }

  PutCustomer() {
    this.customerService.PutCustomer(this.formCustomer.value).subscribe({
      next: (value) => {
        if (typeof value !== 'string') {
          alert(`Cliente actualizado: ${value.name}`);
        }
      },
      error: (err) => {
        alert(err.error);
      }
    });

  }
  PostLogout(){
    this.loginService.PostLogout("xd").subscribe({
      next: (value) => {
        alert(value.mensaje)
        localStorage.clear()
      },
      error: (err) => {
        alert(err.error.mensaje)
      }
    })
  }
}
