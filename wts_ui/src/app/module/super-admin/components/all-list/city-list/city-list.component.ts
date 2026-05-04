import { Component } from '@angular/core';
import { SuperAdminService } from 'src/app/services/superAdmin/super-admin.service';

export interface TableData {
  data: any[];
  columns: Array<any>
  lable: any[];
}

@Component({
  selector: 'app-city-list',
  templateUrl: './city-list.component.html',
  styleUrls: ['./city-list.component.scss']
})
export class CityListComponent {
  public tableData!:TableData
  // public column = ['_id', 'name',  'countryID','stateID','action'];
  // public lable = ['S.N.', 'Name',  'Country ID', 'State ID','Action'];
  public column = ['_id', 'name', 'cityID','action'];
  public lable = ['S.N.', 'Name','City Id', 'Action'];



  constructor(private superAdminService:SuperAdminService){
    this.getAdminList()
  }

  public getAdminList(){
    this.superAdminService.getCitryList(0).subscribe((res:any) => {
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
