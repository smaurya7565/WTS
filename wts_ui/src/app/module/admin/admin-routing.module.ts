import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { WorkListComponent } from './components/work-list/work-list.component';
import { AddEditWorkComponent } from './components/add-edit-work/add-edit-work.component';
import { ViewWorkComponent } from './components/view-work/view-work.component';
import { InCompleteComponent } from './components/in-complete/in-complete.component';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      { path:'dashboard', component:DashboardComponent},
      { path:'work-list', component:WorkListComponent},
      { path:'add-work', component:AddEditWorkComponent},
      { path:'update-work', component:AddEditWorkComponent},
      { path:'view-work', component:ViewWorkComponent},
      { path:'Incomplete', component:InCompleteComponent},
      { path: '**', redirectTo: 'dashboard' },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
