import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private api = 'http://localhost:5000/auth';

  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.loggedIn.asObservable();

  constructor(private http: HttpClient) {}

  register(data: any) {
    return this.http.post(this.api + '/register', data);
  }

  login(data: any) {
    return this.http.post(this.api + '/login', data);
  }

  logout() {
    localStorage.removeItem('token');
    this.loggedIn.next(false);
  }

  setLogin() {
    this.loggedIn.next(true);
  }

  hasToken(): boolean {
    return !!localStorage.getItem('token');
  }
  getPublicUserCount() {
  return this.http.get<{ totalUsers: number }>(
    this.api+'/count'
  );
  }

}
