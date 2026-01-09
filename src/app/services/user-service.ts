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
    return this.http.post(API_URL + '/create-child', { username, password }, { withCredentials: true });
  }

  getDownline(): Observable<any> {
    return this.http.get(API_URL + '/downline', { withCredentials: true });
  }

  changePassword(id: string, newPassword: string): Observable<any> {
    return this.http.post(API_URL + '/change-password/' + id, { newPassword }, { withCredentials: true });
  }

  getMe() {
    console.log('getMe() called');

    return this.http.get<any>(`${API_URL}/me`, {
      headers: {
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache'
      },
      withCredentials: true
    });
  }

}
