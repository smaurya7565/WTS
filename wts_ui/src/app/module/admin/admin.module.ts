import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AddEditWorkComponent } from './components/add-edit-work/add-edit-work.component';
import { WorkListComponent } from './components/work-list/work-list.component';
import { CoreModule } from '../core/core.module';
import {MatTableModule} from '@angular/material/table';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule} from '@angular/material/dialog';
import {MatInputModule} from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ViewWorkComponent } from './components/view-work/view-work.component';
import { MatCardModule } from '@angular/material/card';
import {MatExpansionModule} from '@angular/material/expansion';
import { InCompleteComponent } from './components/in-complete/in-complete.component';


@NgModule({
  declarations: [
    AdminComponent,
    DashboardComponent,
    AddEditWorkComponent,
    WorkListComponent,
    ViewWorkComponent,
    InCompleteComponent,
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    CoreModule,
    MatTableModule,
    MatInputModule,
    MatDialogModule,
    MatButtonModule,
    MatToolbarModule,
    MatPaginatorModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatCardModule,
    MatExpansionModule,
  ]
})
export class AdminModule { }
