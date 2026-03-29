import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ApplicationsService {

  private api = 'http://localhost:3000/applications';

  constructor(private http: HttpClient) {}

  getByUser(userId: number) {
    const url = `${this.api}?userId=${userId}`;

    return this.http.get<any[]>(url);
  }

  add(application: any) {
    return this.http.post(this.api, application);
  }

  update(id: number, data: any) {
    return this.http.patch(`${this.api}/${id}`, data);
  }

  remove(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }

  exists(userId: number, offerId: number) {
    const url = `${this.api}?userId=${userId}&offerId=${offerId}`;

    return this.http.get<any[]>(url).pipe(
      map(results => {
        return results.length > 0;
      })
    );
  }
}
