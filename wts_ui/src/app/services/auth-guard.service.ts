import { Injectable } from '@angular/core';
import { AuthService } from './auth/auth.service';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { USER_TYPES } from '../constants';
import { SharedUtilsService } from './shared-utils/shared-utils.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardService {
  public decodedToken: any;


  constructor(
    private authService: AuthService,
    private sharedUtilsService:SharedUtilsService
  ) { }


  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
  

    // Check if user is logged in
    if (!this.authService.getApiToken()) {
      console.log('canActivate Declining: User is not logged in');
      this.authService.deleteUserInfo();
      this.authService.navigateToLogin();
      return false;
    } else {
      // console.log(route)
        const requiredPermission = route.data && route.data['authorizedRoles'][0] ? route.data['authorizedRoles'][0] : undefined;
        // Check that the user has said permission
        if (requiredPermission) {
          console.log('auth gaurd===========');
          // console.log(this.authService.isUserAuthorized(requiredPermission));
          
          if (!this.authService.isUserAuthorized(requiredPermission)) {
            this.decodedToken = this.authService.getDecodedToken();
            if (this.decodedToken) {
              this.navigateToUserType(this.decodedToken['role']);  
            } else {
              this.authService.navigateToLogin();
            }
            return false;
          }
        }
        return true;
    }
  }

  private navigateToUserType(userType: string) {
    switch (userType) {
      case USER_TYPES.SUPERADMIN.value:
        this.sharedUtilsService.navigateTo('/superAdmin');
        break;
      case USER_TYPES.ADMIN.value:
        this.sharedUtilsService.navigateTo(`admin`);
        break;
    }
  }
}
