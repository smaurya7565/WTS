import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-cursor-pointer',
  templateUrl: './cursor-pointer.component.html',
  styleUrls: ['./cursor-pointer.component.scss']
})
export class CursorPointerComponent {


  top: any;
  left: any;
  expand = false;

  constructor() { }


  @HostListener('document:click', ['$event'])
  onClick($event:any) {
    this.expand = true;
    setTimeout(() => {
      this.expand = false;
    }, 500)
  }

  @HostListener('document:mousemove', ['$event'])
  onMousemove($event:any) {
    this.top = ($event.pageY - 10) + "px";
    this.left = ($event.pageX - 10) + "px";
  }
}
