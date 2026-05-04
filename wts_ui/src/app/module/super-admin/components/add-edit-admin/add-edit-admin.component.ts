import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { SuperAdminService } from 'src/app/services/superAdmin/super-admin.service';

@Component({
  selector: 'app-add-edit-admin',
  templateUrl: './add-edit-admin.component.html',
  styleUrls: ['./add-edit-admin.component.scss']
})
export class AddEditAdminComponent {
  public heading:String = "Add Admin"
  public addEditAdmin!: FormGroup;
  public countryList:Array<any> = []
  public stateList:Array<any> = []
  public cityList:Array<any> = []

  constructor(
    private formBuilder:FormBuilder,
    private _AdminService:SuperAdminService,
    private location: Location,
    private toastrService: ToastrService,
  ) { 
    this.getDefaltData()
    this.addUpdateUser()
  }

  ngOnInit(): void {
  }
  public addUpdateUser(){
    this.addEditAdmin = this.formBuilder.group({
      usertype:['',[Validators.required,]],
      firstname:['',[Validators.required,]],
      lastname:[''],
      dob:['',[Validators.required,]],
      emailid:['',[Validators.required,]],
      mobile:['',[Validators.required,]],
      fathername:['',[Validators.required,]],
      address:['',[Validators.required,]],
      country:['',[Validators.required,]],
      state:['',[Validators.required,]],
      city:['',[Validators.required,]],
      zipcode:['',[Validators.required,]],
      imageurl:['',[Validators.required,]],
    })
  }

  public getDefaltData(){
    this._AdminService.getCountyList().subscribe((res:any) =>{
      this.countryList =res.data
    })
  }
  public getStateList(countryID:any){
    this._AdminService.getSateList(countryID).subscribe((res:any)=>{
      if(res){
        this.stateList = res.data;
      }else{
        // alert("Something Error")
      }
    })

  }
  public getCityList(stateID:any){
    this._AdminService.getCitryList(stateID).subscribe((res:any)=>{
      this.cityList = res.data
    })

  }

  public onSubmit(){
    let data = this.addEditAdmin.value
    let obj = {
      usertype:data?.usertype,
      firstname:data?.firstname,
      lastname:data?.lastname,
      dob:data?.dob,
      emailid:data?.emailid,
      mobile:data?.mobile,
      fathername:data?.fathername,
      address:data?.address,
      city:data?.city,
      state:data.state,
      country:data?.country,
      zipcode:data?.zipcode,
      imageurl:"https://picsum.photos/1200/800",
    }
    if(this.addEditAdmin.invalid){return}
    this._AdminService.addAdmin(obj).subscribe((res:any) => {
      if(res.status == 'Success'){
        this.toastrService.success(res.message)
      }else{
        this.toastrService.error(res.message)
      }
    })

    // console.log(data)
  }
  public onCountrySelet(e:any){
    this.stateList.length = 0;
    let value = e.target.value
    if(value == 0){

    }else{
      this.getStateList(value)
    }
  }
  public onStateSelet(e:any){
    this.cityList.length = 0;
    let value = e.target.value
    if(value == 0){
      
    }else{
      this.getCityList(value)
    }
  }

  public goBack() {
    this.location.back();
  }
  public reset(): void {
    // this.scheduleForm.reset();
  }
}

