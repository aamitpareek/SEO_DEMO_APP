import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Api {
  post(arg0: string, payload: any) {
    throw new Error('Method not implemented.');
  }
  private baseUrl = environment.apiUrl; 

  constructor(private http: HttpClient) { }
  getTestData(endpoint: string): Observable<any> {
    return this.http.get(`${this.baseUrl}${endpoint}`);
  }
  postTestData(endpoint: string, data:any): Observable<any> {
    return this.http.post(`${this.baseUrl}${endpoint}`, data);
  }
}
