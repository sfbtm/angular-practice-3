import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerComponent } from './pages/customer/customer.component';
import { LogsComponent } from './pages/logs/logs.component';

const routes: Routes = [
  {
    path: "customers",
    component: CustomerComponent
  },
  {
    path: "logs",
    component: LogsComponent
  }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
