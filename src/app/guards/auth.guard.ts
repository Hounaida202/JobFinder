import {Injectable} from '@angular/core';
import {AuthService} from '../services/auth';
import {Router} from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthGuard  {

  constructor(private auth: AuthService, private router: Router) {}

  canActivate() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return false;
    }
    return true;
  }
}
