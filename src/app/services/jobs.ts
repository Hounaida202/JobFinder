import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class JobsService {

  private api = 'https://www.themuse.com/api/public/jobs';

  constructor(private http: HttpClient) {}

  getJobs(page: number = 1): Observable<any> {
    return this.http.get(`${this.api}?page=${page}`);
  }
}
