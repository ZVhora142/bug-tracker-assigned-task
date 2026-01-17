import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BugsService {

  private api = 'http://localhost:5000/bugs';

  constructor(private http: HttpClient) {}

  checkDuplicate(title: string) {
  return this.http.get(`${this.api}/check-duplicate?title=${title}`);
  }
  getPublicBugs() {
  return this.http.get<any[]>(`${this.api}/public`);
  }

  getBugs() {
    return this.http.get<any[]>(this.api);
  }

  getBug(id: string) {
    return this.http.get(`${this.api}/${id}`);
  }

  addBug(data: any) {
    return this.http.post(`${this.api}/add`, data);
  }

  updateBug(id: string, data: any) {
    return this.http.put(`${this.api}/${id}`, data);
  }

  deleteBug(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
