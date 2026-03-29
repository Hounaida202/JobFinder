import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {AuthService} from '../../../services/auth';

@Component({
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',

  imports: [FormsModule]
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private auth: AuthService) {}

  login() {
    this.auth.login(this.email, this.password);
  }
}
