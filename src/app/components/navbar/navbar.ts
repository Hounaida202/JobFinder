/*
import { Component } from '@angular/core';
import {AuthService} from '../../services/auth';
import {RouterModule} from '@angular/router';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <nav>

      <a routerLink="/">Jobs</a>

      <ng-container *ngIf="auth.isLoggedIn(); else guest">

        <a routerLink="/favorites">Favoris</a>
        <button (click)="auth.logout()">Logout</button>

      </ng-container>

      <ng-template #guest>
        <a routerLink="/login">Login</a>
        <a routerLink="/signup">Register</a>
      </ng-template>

    </nav>
  `,
  imports: [RouterModule, CommonModule]
})
export class NavbarComponent {
  constructor(public auth: AuthService) {}
}
*/
import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import * as FavoritesActions from '../../store/favorites.actions';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl:'./navbar.css',
  imports: [RouterModule, CommonModule]
})
export class NavbarComponent {
  constructor(
    public auth: AuthService,
    private store: Store
  ) {}

  logout() {
    this.auth.logout();
  }
}
