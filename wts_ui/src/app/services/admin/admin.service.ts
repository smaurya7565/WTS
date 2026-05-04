import { Injectable } from '@angular/core';
import { environment } from 'src/environment/environment';
import { HttpService } from '../http/http.service';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  public url:String= "";

  constructor(private httpService:HttpService) { 
    this.url = environment.API_URL
  }

  public getWorkList(userId:any){
    let url = `${this.url}/api/admin/workList?userId=${userId}`
    return this.httpService.get(url)
  }

  public getTasks(){
    let url = `${this.url}/api/admin/tasks`
    return this.httpService.get(url)
  }

  public getRepeat(){
    let url = `${this.url}/api/admin/repeat`
    return this.httpService.get(url)
  }

  public getMessageType(){
    let url = `${this.url}/api/admin/messageType`
    return this.httpService.get(url)
  }

  public getPriority(){
    let url = `${this.url}/api/admin/Priority`
    return this.httpService.get(url)
  }

  public getWorkByIdW(id:any){
    let url = `${this.url}/api/admin/workByIdW?id=${id}`
    return this.httpService.get(url)
  }

  public getWorkByIdE(id:any){
    let url = `${this.url}/api/admin/workByIdE?id=${id}`
    return this.httpService.get(url)
  }

  public createWork(data:any){
    let url = `${this.url}/api/admin/addwork`
    return this.httpService.post(url,data)
  }

  public getDashboardCount(value:any){
    let url = `${this.url}/api/admin/dashboardCard?userId=${value}`
    return this.httpService.get(url)
  }

  public getsearchWork(value:any, userId:any){
    let genUrl;
    if(value == 2){
      genUrl = `/api/admin/createWork?userId=${userId}`
    }
    if(value == 3){
      genUrl = `/api/admin/completeWork?userId=${userId}`
    }
    let url = `${this.url}${genUrl}`
    return this.httpService.get(url)
  }

  public getInfoByDate(val:any,userId:any){
    let url = `${this.url}/api/admin/donut?day=${val}&userId=${userId}`
    return this.httpService.get(url)
  }

  public updateWork(workId:any,status:any) {
    let url = `${this.url}/api/admin/updateWork?workId=${workId}`
    return this.httpService.put(url,{status:status})
  }

}
