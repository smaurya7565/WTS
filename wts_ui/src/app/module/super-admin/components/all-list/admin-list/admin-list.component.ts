import { Component } from '@angular/core';
import { SuperAdminService } from 'src/app/services/superAdmin/super-admin.service';


export interface TableData {
  data: any[];
  columns: Array<any>
  lable: any[];
}

@Component({
  selector: 'app-admin-list',
  templateUrl: './admin-list.component.html',
  styleUrls: ['./admin-list.component.scss']
})
export class AdminListComponent {
  public tableData!:TableData
  public column = ['_id', 'firstname',  'emailid', 'mobile','usertype', 'address', 'action' ];
  public lable = ['S.N.', 'Name',  'Email ID', 'Mobile N.','Type', 'Address', 'Action' ];



  constructor(private superAdminService:SuperAdminService){
    this.getAdminList()
  }

  public getAdminList(){
    this.superAdminService.getAdminList().subscribe((res:any) => {
      if (res.status === 'Success') {
        // console.log(res.data)
        this.tableData = {
          data:res.data,
          columns:this.column,
          lable:this.lable,
        }
      } else {
        alert(res.message);
      }
    })
  }
}
