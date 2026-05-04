import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { KEYS } from 'src/app/constants';
import { AdminService } from 'src/app/services/admin/admin.service';
import { StorageService } from 'src/app/services/storage/storage.service';


export interface TableData {
  data: any[];
  columns: string[];
  lable: string[];
  condition?: Boolean;
}

@Component({
  selector: 'app-in-complete',
  templateUrl: './in-complete.component.html',
  styleUrls: ['./in-complete.component.scss']
})
export class InCompleteComponent {
  public tableData!: TableData
  public UserInfo: any;
  public column = ['_id', 'workPriority', 'tasks', 'startDate', 'startTime', 'status', 'action'];
  public lable = ['Id', 'Workpriority', 'Task', 'Start Date', 'Start Time', 'Status', 'Action'];


  constructor(private adminService: AdminService,
    private storageService: StorageService,
    private toastrService:ToastrService
  ) {
    let Info = this.storageService.getFromLocalStorage(KEYS.USER_INFO)
    this.UserInfo = JSON.parse(Info ? Info : "")
    this.getWorkList(this.UserInfo._id)
  }


  public getWorkList(userId: any) {
    this.adminService.getsearchWork(2, userId).subscribe((res: any) => {
      if (res.status === 'Success') {
        this.tableData = {
          data: res.data,
          columns: this.column,
          lable: this.lable,
          condition: true,
        }
      } else {
        alert(res.message);
      }
    }, error => {
      this.tableData = {
        data: [],
        columns: this.column,
        lable: this.lable,
        condition: true,
      }
      this.toastrService.info("No Data Found")
      console.log(error)
    }
    );
  }

}
