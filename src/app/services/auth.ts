import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { loadFavorites, clearFavorites } from '../store/favorites.actions';
@Injectable({ providedIn: 'root' })
export class AuthService {

  private api = 'http://localhost:3000/users';
  isLoggedIn = signal<boolean>(!!localStorage.getItem('user'));

/*
  constructor(private http: HttpClient, private router: Router) {}
*/
  constructor(
    private http: HttpClient,
    private router: Router,
    private store: Store
  ) {}

  signup(user: any) {
    return this.http.post(this.api, user);
  }

  /*login(email: string, password: string) {
    this.http.get<any[]>(`${this.api}?email=${email}&password=${password}`)
      .subscribe(users => {

        console.log('Users found:', users);

       /!* if (users && users.length > 0) {
          localStorage.setItem('user', JSON.stringify(users[0]));
          this.isLoggedIn.set(true);
          this.router.navigate(['/']);
        }*!/
        if (users && users.length > 0) {
          localStorage.setItem('user', JSON.stringify(users[0]));
          this.isLoggedIn.set(true);

          this.store.dispatch(loadFavorites({ userId: users[0].id }));

          this.router.navigate(['/']);
        }
      else {
          alert('Invalid credentials');
        }
      });
  }*/
  login(email: string, password: string) {
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    // Chercher par email uniquement
    this.http.get<any[]>(`${this.api}?email=${cleanEmail}`)
      .subscribe(users => {
        const foundUser = users.find(u => u.password === cleanPassword);

        if (foundUser) {
          localStorage.setItem('user', JSON.stringify(foundUser));
          this.isLoggedIn.set(true);

          // Charger les favoris
          this.store.dispatch(loadFavorites({ userId: foundUser.id }));

          this.router.navigate(['/']);
        } else {
          alert('Invalid credentials');
        }
      });
  }

  /*logout() {
    localStorage.removeItem('user');
    this.isLoggedIn.set(false);
    this.router.navigate(['/login']);
  }*/
  logout() {
    localStorage.removeItem('user');
    this.isLoggedIn.set(false);
    this.store.dispatch(clearFavorites());
    this.router.navigate(['/login']);
  }
  updateUser(id: number, data: any) {
    return this.http.patch(`http://localhost:3000/users/${id}`, data);
  }
}
