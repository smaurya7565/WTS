import { Component } from '@angular/core';

@Component({
  selector: 'app-setting',
  templateUrl: './setting.component.html',
  styleUrls: ['./setting.component.scss']
})
export class SettingComponent {
  public settingList:Array<any> = [
    {
      name:"Country List",
      color:"rgb(39, 190, 142)",
      icon:"bi bi-globe-americas",
      link:"country-list"
    },
    {
      name:"State List",
      color:"rgb(39, 190, 142)",
      icon:"bi bi-map",
      link:"state-list"
    },
    {
      name:"City List",
      color:"rgb(39, 190, 142)",
      icon:"bi bi-pin-map-fill",
      link:"city-list"
    },
    {
      name:"Task List",
      color:"rgb(39, 190, 142)",
      icon:"bi bi-list-task",
      link:"task-list"
    },
    {
      name:"Repeat List",
      color:"rgb(39, 190, 142)",
      icon:"bi bi-arrow-repeat",
      link:"repeat-list"
    },
    {
      name:"Message Type List",
      color:"rgb(39, 190, 142)",
      icon:"bi bi-chat-left-dots",
      link:"message-list"
    },
    {
      name:"Work Priority List",
      color:"rgb(39, 190, 142)",
      icon:"bi bi-person-workspace",
      link:"work-priority-list"
    },
  ]

  public onCardClick(evt: MouseEvent){
    console.log(evt);
  }

  constructor(){
    
  }

}
