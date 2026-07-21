import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PagesRoutingModule } from './pages-routing.module';
import { CustomerComponent } from './customer/customer.component';
import { LogsComponent } from './logs/logs.component';
import { EstablecimientosComponent } from './establecimientos/establecimientos.component';
import { ReactiveFormsModule } from '@angular/forms';
import { PagesComponent } from './pages.component';
import { RouterModule } from '@angular/router';


@NgModule({
  declarations: [
    CustomerComponent,
    LogsComponent,
    EstablecimientosComponent,
    PagesComponent,
  ],
  imports: [
    CommonModule,
    PagesRoutingModule,
    ReactiveFormsModule,
    RouterModule
  ]
})
export class PagesModule { }
