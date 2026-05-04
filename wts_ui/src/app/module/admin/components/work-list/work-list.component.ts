import { Component, Directive, EventEmitter, Input, Output, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/services/admin/admin.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { StorageService } from 'src/app/services/storage/storage.service';
import { KEYS } from 'src/app/constants';


export interface TableData {
  data: any[];
  columns: string[];
  lable: string[];
  Boolean?: Boolean
}

@Component({
  selector: 'app-work-list',
  templateUrl: './work-list.component.html',
  styleUrls: ['./work-list.component.scss']
})
export class WorkListComponent {
  public UserInfo:any;
  public filterData!: FormGroup
  public byDateWork: any;
  public tableData!: TableData
  public column = ['_id', 'workPriority', 'tasks', 'startDate', 'startTime', 'status', 'action'];
  public lable = ['Id', 'Workpriority', 'Task', 'Start Date', 'Start Time', 'Status', 'Action'];

  constructor(
    private router: Router,
    private adminService: AdminService,
    private formBuilder: FormBuilder,
    private toastrService: ToastrService,
    private storageService:StorageService
  ) {
    let Info = this.storageService.getFromLocalStorage(KEYS.USER_INFO)
    try {
      this.UserInfo = Info ? JSON.parse(Info) : null;
    } catch (e) {
      console.error("Error parsing user info", e);
      this.UserInfo = null;
    }
    if (this.UserInfo) {
      this.getWorkList()
    } else {
      this.router.navigate(['/login']);
    }
  }



  ngOnInit() {
    this.filterData = this.formBuilder.group({
      startDate: "",
      endDate: "",
    })
  }


  public add() {
    this.router.navigate(['admin/add-work']);
  }

  public getWorkList() {
    this.adminService.getWorkList(this.UserInfo._id).subscribe((res: any) => {
      if (res.status === 'Success') {
        this.tableData = {
          data: res.data,
          columns: this.column,
          lable: this.lable
        }
      } else {
        alert(res.message);
      }
    },error => {
      this.tableData = {
        data: [],
        columns: this.column,
        lable: this.lable
      }
      this.toastrService.info("No Data Found")
      console.error('Error updating work status:', error);
    }
    );
  }

  public submitForm() {
    let fromData = this.filterData.value
    console.log(fromData)
  }

  public onChange(event: any) {
    let value = event.target.value
    this.byDateWork = value
    if (value == 4) { return }
    if (value == 1) {
      this.getWorkList()
      return;
    }
    this.adminService.getsearchWork(value, this.UserInfo._id).subscribe((res: any) => {
      if (res.status === 'Success') {
        this.tableData = {
          data: res.data,
          columns: this.column,
          lable: this.lable
        }
      } else {
        alert(res.message);
      }
    }, error => {
      this.tableData = {
        data: [],
        columns: this.column,
        lable: this.lable,
      }
      this.toastrService.info("No Data Found")
      console.log(error)
    }
    );
  }
}
