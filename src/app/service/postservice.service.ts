import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost } from '../shared/models/post';
import { Iuser } from '../shared/models/user';

@Injectable({
  providedIn: 'root'
})
export class PostserviceService {

  BASE_URL : string =environment.BASE_URL;
  POST_URL : string = `${this.BASE_URL}/posts`
  USER_URL : string = `${this.BASE_URL}/users`
  constructor(

    private _httpclient : HttpClient
  ) { }

  fetchAllData() : Observable<Ipost[]>{
    return this._httpclient.get<Ipost[]>(this.POST_URL)
  }

  fetchUsersData() : Observable<Iuser[]>{
    return this._httpclient.get<Iuser[]>( this.USER_URL)
  }
}
