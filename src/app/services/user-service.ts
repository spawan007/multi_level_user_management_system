import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:3000/api/users';

@Injectable({
  providedIn: 'root'
})

export class UserService {
  constructor(private http: HttpClient) { }

  createChild(username: string, password: string): Observable<any> {
    return this.http.post(API_URL + '/create-child', { username, password });
  }

  getDownline(): Observable<any> {
    return this.http.get(API_URL + '/downline');
  }

  changePassword(id: string, newPassword: string): Observable<any> {
    return this.http.post(API_URL + '/change-password/' + id, { newPassword });
  }

  getMe(): Observable<any> {
    return this.http.get(API_URL + '/me');
  }
  
}