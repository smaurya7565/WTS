import { Component } from '@angular/core';
import { SuperAdminService } from 'src/app/services/superAdmin/super-admin.service';

export interface TableData {
  data: any[];
  columns: Array<any>
  lable: any[];
}

@Component({
  selector: 'app-country-list',
  templateUrl: './country-list.component.html',
  styleUrls: ['./country-list.component.scss']
})
export class CountryListComponent {
  public tableData!:TableData
  public column = ['_id', 'name',  'countryID', 'abbreviation','action'];
  public lable = ['S.N.', 'Name',  'Country ID', 'Abbreviation','Action'];



  constructor(private superAdminService:SuperAdminService){
    this.getAdminList()
  }

  public getAdminList(){
    this.superAdminService.getCountyList().subscribe((res:any) => {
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
