import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SuperAdminComponent } from './super-admin.component';
import { AddEditAdminComponent } from './components/add-edit-admin/add-edit-admin.component';
import { AdminListComponent } from './components/all-list/admin-list/admin-list.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SettingComponent } from './components/setting/setting.component';
import { CountryListComponent } from './components/all-list/country-list/country-list.component';
import { CityListComponent } from './components/all-list/city-list/city-list.component';
import { StateListComponent } from './components/all-list/state-list/state-list.component';
import { TaskListComponent } from './components/all-list/task-list/task-list.component';
import { RepeatListComponent } from './components/all-list/repeat-list/repeat-list.component';
import { WorkPriorityListComponent } from './components/all-list/work-priority-list/work-priority-list.component';
import { MessageListComponent } from './components/all-list/message-list/message-list.component';

const routes: Routes = [
  {
    path: '',
    component: SuperAdminComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      {
        path: 'admin-list',
        children: [
          { path: '', component: AdminListComponent },
          { path: 'create-admin', component: AddEditAdminComponent },
          { path: 'update-admin', component: AddEditAdminComponent },
          { path: 'country-list', component: AddEditAdminComponent },
        ]
      },
      {
        path: 'setting',
        children: [
          { path: '', component: SettingComponent },
          { path: 'country-list', component: CountryListComponent },
          { path: 'state-list', component: StateListComponent },
          { path: 'city-list', component: CityListComponent },
          { path: 'task-list', component: TaskListComponent },
          { path: 'repeat-list', component: RepeatListComponent },
          { path: 'message-list', component: MessageListComponent },
          { path: 'work-priority-list', component: WorkPriorityListComponent },
        ]
      },
      { path: '**', redirectTo: 'dashboard' },
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SuperAdminRoutingModule { }
