import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { USER_TYPES } from 'src/app/constants';
import { AuthService } from 'src/app/services/auth/auth.service';
import { SharedUtilsService } from 'src/app/services/shared-utils/shared-utils.service';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  public loginForm!: FormGroup
  public decodedToken:any;




  constructor(
    private formBuilder: FormBuilder,
    private _AuthService: AuthService,
    private userService:UserService,
    private sharedUtilsService: SharedUtilsService,
    private toastrService: ToastrService,
    ) {

  }

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    })
  }




  public onSubmit() {
    let formData = this.loginForm.value;
    if (this.loginForm.invalid) { return }
    let obj = {
      username: formData?.username,
      password: formData?.password,
    }
    this._AuthService.login(obj).subscribe((res: any) => {
      if (res.token) {
        this._AuthService.setApiToken(res.token)
        this.decodedToken = this._AuthService.getDecodedToken();
        // console.log(this.decodedToken)
        this.userService.setUserInfo(res.data)
      this.userService.setRole(this.decodedToken['role']);
      this.navigateToUserType(this.decodedToken['role']);
      } else {
        this.toastrService.info(res.message)
      }
    }, error => {
      console.log(error);
      this.toastrService.error(error?.error.message || error)
    });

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
