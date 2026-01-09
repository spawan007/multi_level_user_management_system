import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:3000/api/admin';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  constructor(private http: HttpClient) { }

  getNextLevel(): Observable<any> {
    return this.http.get(API_URL + '/next-level', { withCredentials: true });
  }

  getDownline(id: string): Observable<any> {
    return this.http.get(API_URL + '/downline/' + id, { withCredentials: true });
  }

  credit(toId: string, amount: number): Observable<any> {
    return this.http.post(API_URL + '/credit', { toId, amount }, { withCredentials: true });
  }

  getSummary(): Observable<any> {
    return this.http.get(API_URL + '/summary', { withCredentials: true });
  }
}