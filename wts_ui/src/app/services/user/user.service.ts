import { Injectable } from '@angular/core';
import { StorageService } from '../storage/storage.service';
import { KEYS } from 'src/app/constants';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private role: string = '';
  private userInfo: any = {};

  constructor(
    private storageService:StorageService
  ) { }

  public setRole(role: string): void {
    if (role) {
      this.role = role;
      this.storageService.setInLocalStorage(KEYS.ROLE, role);
    }
  }
  
  public setUserInfo(userInfo: any): void {
    if (userInfo) {
      this.userInfo = userInfo;
      this.storageService.setInLocalStorage(KEYS.USER_INFO, userInfo);
    }
  }

  public getRole(): string {
    if (!this.role) {
      this.role = this.storageService.getFromLocalStorage(KEYS.ROLE) || '';
    }
    return this.role;
  }
  
}
