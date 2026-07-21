import { Component, inject } from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {

  private loginService = inject(LoginService);
  
  private formBuilder = inject(FormBuilder);

  private router = inject(Router);

  public formLogin : FormGroup = this.formBuilder.group({
    correo: [],
    password: []
  })

  
  PostLogin(){
    this.loginService.PostLogin(this.formLogin.value).subscribe({
      next: (value) => {
        if (value.success) {
          localStorage.setItem("token", value.detalle!.token)
          this.router.navigateByUrl('pages')
          alert(value.mensaje)
        }
        
      },
      error: (err) => {
        alert(err.error.mensaje)
        console.log(err.error.mensaje)
      }
    })
  }

}
