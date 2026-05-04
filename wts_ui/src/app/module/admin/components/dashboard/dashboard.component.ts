import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { KEYS } from 'src/app/constants';
import { AdminService } from 'src/app/services/admin/admin.service';
import { StorageService } from 'src/app/services/storage/storage.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  public UserInfo: any;
  public day: any;
  public donut: any
  public cardInfo: Array<any> = [
    {
      headiing: "Total Work",
      count: 0,
      color: "",
      lable: "totalWork"
    },
    {
      headiing: "Complete Work",
      count: 0,
      color: "",
      lable: "completeWork"
    },
    {
      headiing: "Incomplete Work",
      count: 0,
      color: "",
      lable: "inCompleteWork"
    },
    {
      headiing: "Today Work",
      count: 0,
      color: "",
      lable: "todayWork"
    },
  ]

  constructor(
    private _AdminService: AdminService,
    private toastrService: ToastrService,
    private storageService:StorageService
  ) {
    let Info = this.storageService.getFromLocalStorage(KEYS.USER_INFO)
    this.UserInfo = JSON.parse(Info ? Info : "")
    this.getCardData(this.UserInfo._id)
    this.getByDayInfo(7,this.UserInfo._id)
  }



  public getCardData(UserId:any) {
    this._AdminService.getDashboardCount(UserId).subscribe((res: any) => {
      this.cardInfo.map((x) => {
        x.count = res.data[x.lable]
      })
    })
  }

  public onlyTypeNumber(event: any) {
    debugger
    const charCode = (event.which) ? event.which : event.keyCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
    if (this.day) {
      alert(this.day)
      this.getByDayInfo(event?.target?.value, this.UserInfo._id)
    }
  }


  public getByDayInfo(day: any,userId:any) {
    this._AdminService.getInfoByDate(day,userId).subscribe((res: any) => {
      if (res.status == "Success") {
        this.donut = res.data;
      } else {
        this.toastrService.error(res.massege)
      }
    })

  }

  onEnter() {
    if (this.day) {
      this.getByDayInfo(this.day, this.UserInfo._id)
    }
  }

}
