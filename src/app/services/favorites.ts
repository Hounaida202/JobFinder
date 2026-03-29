import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class FavoritesService {

  private api = 'http://localhost:3000/favoritesOffers';

  constructor(private http: HttpClient) {}

  getByUser(userId: number) {
    return this.http.get<any[]>(`${this.api}?userId=${userId}`);
  }

  add(favorite: any) {
    return this.http.post<any>(this.api, favorite);
  }

  remove(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
