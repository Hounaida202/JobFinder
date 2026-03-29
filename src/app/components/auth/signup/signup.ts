import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {AuthService} from '../../../services/auth';

@Component({
  standalone: true,
  templateUrl: './signup.html',
  styleUrl: './signup.css',

  imports: [FormsModule]
})
export class SignupComponent {

  user: any = {};

  constructor(private auth: AuthService) {}

  register() {
    this.auth.signup(this.user).subscribe(() => {
      alert('Compte créé');
    });
  }
}
