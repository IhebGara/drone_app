import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminRoutingModule } from './admin-routing.module';
import {DashboardAdminComponent} from "./dashboard-admin/dashboard-admin.component";
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { AdminsidemenuComponent } from './adminsidemenu/adminsidemenu.component';



@NgModule({
  declarations: [

    DashboardAdminComponent,
      AdminLayoutComponent,
      AdminsidemenuComponent
  ],
    imports: [

        CommonModule,
      AdminRoutingModule,
    ],
})
export class AdminModule {}
