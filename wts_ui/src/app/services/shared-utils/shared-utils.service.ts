import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class SharedUtilsService {

  constructor(
    private router:Router
  ) { }


  public navigateTo(url: any) {
    if (!url) {
      return;
    }
    this.router.navigate(this.convertToArray(url));
  }

  public convertToArray(element: { constructor: ArrayConstructor; }) {
    if (!element) {
      return [];
    }
    return element.constructor === Array ? element : [element];
  }

}
