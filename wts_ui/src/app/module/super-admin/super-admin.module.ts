import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SuperAdminRoutingModule } from './super-admin-routing.module';
import { AddEditAdminComponent } from './components/add-edit-admin/add-edit-admin.component';
import { AdminListComponent } from './components/all-list/admin-list/admin-list.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatPaginatorModule } from '@angular/material/paginator';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { CoreModule } from "../core/core.module";
import { SettingComponent } from './components/setting/setting.component';
import { MatIconModule } from '@angular/material/icon'
import { MatPseudoCheckboxModule } from '@angular/material/core';
import { CountryListComponent } from './components/all-list/country-list/country-list.component';
import { CityListComponent } from './components/all-list/city-list/city-list.component';
import { StateListComponent } from './components/all-list/state-list/state-list.component';
import { TaskListComponent } from './components/all-list/task-list/task-list.component';
import { RepeatListComponent } from './components/all-list/repeat-list/repeat-list.component';
import { WorkPriorityListComponent } from './components/all-list/work-priority-list/work-priority-list.component';
import { MessageListComponent } from './components/all-list/message-list/message-list.component';




@NgModule({
    declarations: [
        AddEditAdminComponent,
        AdminListComponent,
        DashboardComponent,
        SettingComponent,
        CountryListComponent,
        CityListComponent,
        StateListComponent,
        TaskListComponent,
        RepeatListComponent,
        WorkPriorityListComponent,
        MessageListComponent
    ],
    imports: [
        CommonModule,
        SuperAdminRoutingModule,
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
        CoreModule,
    ]
})
export class SuperAdminModule { }
