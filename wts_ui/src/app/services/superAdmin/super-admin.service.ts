import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root'
})
export class SuperAdminService {
  public API_URL = environment.API_URL

  constructor(
    private _httpClient: HttpClient
  ) { }

  public getCountyList() {
    let url = `${this.API_URL}/api/superAdmin/country`
    return this._httpClient.get(url)
  }
  public getSateList(countryID: any) {
    let url = `${this.API_URL}/api/superAdmin/states?countryID=${countryID}`
    return this._httpClient.get(url)
  }
  public getCitryList(stateID: any) {
    let url = `${this.API_URL}/api/superAdmin/city?stateID=${stateID}`
    return this._httpClient.get(url)
  }
  public getAdminList() {
    let url = `${this.API_URL}/api/superAdmin/adminList`
    return this._httpClient.get(url)
  }

  // post API
  public addCountry(data: any) {
    let url = `${this.API_URL}/api/superAdmin/country/create`
    return this._httpClient.post(url, data)
  }
  public addState(data: any) {
    let url = `${this.API_URL}/api/superAdmin/states/create`
    return this._httpClient.post(url, data)
  }
  public addCity(data: any) {
    let url = `${this.API_URL}/api/superAdmin/city/create`
    return this._httpClient.post(url, data)
  }
  public addAdmin(data: any) {
    let url = `${this.API_URL}/api/superAdmin/createUser`
    return this._httpClient.post(url, data)
  }

}
