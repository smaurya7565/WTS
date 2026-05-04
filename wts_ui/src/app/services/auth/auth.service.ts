import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {  getApiEndPoint, getLabelFromKey, KEYS } from '../../constants';
import { environment } from 'src/environment/environment';
import { StorageService } from '../storage/storage.service';
import { JwtHelperService } from '@auth0/angular-jwt';
import { HttpService } from '../http/http.service';
import { UserService } from '../user/user.service';
import { SharedUtilsService } from '../shared-utils/shared-utils.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userPermissions: Array<string> = [];
  private decodedToken:any;
  private readonly jwtHelperService = new JwtHelperService();
  public url: any

  constructor(
    private httpClient: HttpClient,
    private storageService:StorageService,
    private httpService: HttpService,
    private userService:UserService,
    private sharedUtilsService:SharedUtilsService
    ) {
    this.url = environment.API_URL
  }

  public getApiToken() {
    return this.storageService.getFromLocalStorage(KEYS.API_TOKEN)
  }

  public setApiToken(token: string) {
    // this.storageService.setInCookie(KEYS.API_TOKEN, token, 5);
    this.storageService.setInLocalStorage(KEYS.API_TOKEN, token)
  }

  public getDecodedToken(): any {
    if (this.getApiToken()) {
      const token = this.getApiToken();
      return this.decodedToken = token ? this.jwtHelperService.decodeToken(token) : this.logout();;
    }
  }

  public logout(userDetail?: any) {
    const url = `${getApiEndPoint()}/logout`;
    return this.httpService.delete(url);
  }

  public login(userDetail: any) {
    const url = `${getApiEndPoint()}/api/auth/login`;
    return this.httpService.post(url, userDetail);
  }

  public deleteUserInfo() {
    // this.storageService.deleteCookie(KEYS.API_TOKEN);
    this.storageService.deleteFromLocalStorage(KEYS.API_TOKEN);
    this.storageService.deleteFromLocalStorage(KEYS.ROLE);
    this.userService.setRole('');
    this.userService.setUserInfo({});
  }

  public navigateToLogin() {
    this.deleteUserInfo();
    const $this = this;
    $this.sharedUtilsService.navigateTo('auth');
  }

  public isUserAuthorized(permission: any): boolean {
    // Load user permissions if they aren not loaded yet.
    // TODO: Cache permissions for a minute or so.
    this.loadUserPermissions();
    // console.log(this.userPermissions);
      if (this.userService.getRole()==='super_admin') {
        this.userPermissions = ['can_manage_super_admin', 'can_manage_admin']
      }
    // Checking if permission variable is array,if yes then check any of the value exist in it and we are only doing for Register Bank
    if (Array.isArray(permission)) {
      return this.userPermissions.some(a => permission.some(m => a === m));
    }
    // true if user is admin or has specific permission.

    return  (this.userPermissions.includes('super_admin')) || this.userPermissions.includes(permission);
  }

  private loadUserPermissions(): void {
    // We need to always load the permissions because if they are changed in the backend,
    // you will have to do a full page load to reset permissions instead of them resetting on their own

    // get token from the local storage.
      // decode the token
      const decodedToken = this.getDecodedToken();
      // extract the permissions if they are present in the token.
      if (decodedToken && decodedToken) {
        this.userPermissions = decodedToken[KEYS.ROLE]
      } else {
        this.userPermissions = [];
      }
  }


}
