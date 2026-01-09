import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:3000/api/balance';

@Injectable({
  providedIn: 'root'
})

export class BalanceService {
  constructor(private http: HttpClient) { }

  recharge(amount: number): Observable<any> {
    return this.http.post(API_URL + '/recharge', { amount });
  }

  credit(toId: string, amount: number): Observable<any> {
    return this.http.post(API_URL + '/credit', { toId, amount });
  }

  getStatement(): Observable<any> {
    return this.http.get(API_URL + '/statement');
  }
  
}