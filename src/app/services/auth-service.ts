import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

const API_URL = 'http://localhost:3000/api/auth';

@Injectable({
  providedIn: 'root'
})

export class AuthService {
  constructor(private http: HttpClient) { }

  login(username: string, password: string, captchaToken: string): Observable<any> {
    return this.http.post(API_URL + '/login', { username, password, captchaToken }, { withCredentials: true }).pipe(tap(() => { }));
  }

  logout(): Observable<any> {
    return this.http.get(API_URL + '/logout', { withCredentials: true }).pipe(tap(() => { }));
  }

  isLoggedIn(): boolean {
    return document.cookie.includes('token=');
  }
}
