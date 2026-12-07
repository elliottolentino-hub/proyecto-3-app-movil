import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { APP_CONFIG } from '../config/app.config';

export interface Item {
  id: number;
  title: string;
  category: string;
}

@Injectable({
  providedIn: 'root'
})
export class ItemsService {
  constructor(private http: HttpClient) {}

  searchItems(query: string): Observable<Item[]> {
    const params = new HttpParams().set('q', query || '');
    return this.http.get<Item[]>(`${APP_CONFIG.NGROK_URL}/items`, { params });
  }
              }
