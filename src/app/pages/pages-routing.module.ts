import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerComponent } from './customer/customer.component';
import { EstablecimientosComponent } from './establecimientos/establecimientos.component';
import { LogsComponent } from './logs/logs.component';
import { PagesComponent } from './pages.component';
import { authGuard } from '../custom/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: PagesComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'customers', pathMatch: 'full' },
      { path: 'customers', component: CustomerComponent },
      { path: 'logs', component: LogsComponent },
      { path: 'establecimientos', component: EstablecimientosComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule {

}
