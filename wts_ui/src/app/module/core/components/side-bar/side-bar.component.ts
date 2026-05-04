import { Component } from '@angular/core';
import { KEYS } from 'src/app/constants';
import { DialogService } from 'src/app/services/admin/dialog.service';
import { AuthGuardService } from 'src/app/services/auth-guard.service';
import { AuthService } from 'src/app/services/auth/auth.service';

@Component({
  selector: 'app-side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.scss']
})
export class SideBarComponent {
  public userInfo:any ={
    name:"",
    role:"",
  }
  
  constructor(
    private dialogService: DialogService,
    private authService:AuthService
    ) {
    let info = localStorage.getItem(KEYS.USER_INFO)
    let Info = JSON.parse(info || "")
    this.userInfo.role = Info.usertype
    this.userInfo.name = Info.firstname + ' ' + Info.lastname
  }

  showComingSoonDialog(): void {
    this.dialogService.openComingSoonDialog();
  }

  public logOut(){
    this.authService.navigateToLogin()
  }

}
