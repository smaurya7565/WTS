import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdminService } from 'src/app/services/admin/admin.service';

@Component({
  selector: 'app-view-work',
  templateUrl: './view-work.component.html',
  styleUrls: ['./view-work.component.scss']
})
export class ViewWorkComponent {
  public workItem:any;
  public workId:any;


  constructor(
    private route: ActivatedRoute,
    private _AdminService:AdminService
  ){
    this.route.queryParams.subscribe(params => {
      const itemId = params['id'];
      if (itemId) {
        this.workId = itemId;
        this.getWorkById(this.workId)
      } else {

      }
    });

  }


  public getWorkById(id:any){
    this._AdminService.getWorkByIdW(id).subscribe((res:any) =>{
      if(res.status === 'Success'){
        this.workItem = res.data;
      }else{
        alert(res.message)
      }
    })
  }

  public complete(id:any){
    this._AdminService.updateWork(id,"completed").subscribe((res:any) =>{
      if(res.status === 'Success'){
        alert(res.message)
      }else{
        alert(res.message)
      }
    })

  }

}
