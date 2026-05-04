import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from './services/auth-guard.service';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./module/authentication/authentication.module').then(m => m.AuthenticationModule)
  },
  {
    path: 'superAdmin',
    canActivate: [AuthGuardService], data: { authorizedRoles: ['can_manage_super_admin'], break: {skip:true}},
    loadChildren: () => import('./module/super-admin/super-admin.module').then(m => m.SuperAdminModule)
  },
  {
    path: 'admin',
    canActivate: [AuthGuardService], data: { authorizedRoles: ['admin'], break: {skip:true}},
    loadChildren: () => import('./module/admin/admin-routing.module').then(m => m.AdminRoutingModule)
  },
  { path: '', redirectTo:'auth', pathMatch:'full'},
  { path: '**', redirectTo:'auth'},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
