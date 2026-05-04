import { Component } from '@angular/core';
import { SuperAdminService } from 'src/app/services/superAdmin/super-admin.service';

export interface TableData {
  data: any[];
  columns: Array<any>
  lable: any[];
}

@Component({
  selector: 'app-state-list',
  templateUrl: './state-list.component.html',
  styleUrls: ['./state-list.component.scss']
})
export class StateListComponent {
  public tableData!:TableData
  public column = ['_id', 'name', 'stateID', 'action'];
  public lable = ['S.N.', 'Name',  'State ID','Action'];
  // public column = ['_id', 'name',  'countryID','stateID', 'abbreviation','action'];
  // public lable = ['S.N.', 'Name',  'Country ID', 'State ID','Abbreviation','Action'];



  constructor(private superAdminService:SuperAdminService){
    this.getAdminList()
  }

  public getAdminList(){
    this.superAdminService.getSateList(0).subscribe((res:any) => {
      if (res.status === 'Success') {
        // console.log(res)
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