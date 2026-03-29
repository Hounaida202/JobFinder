import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {

  user: any;
  successMessage: string = '';
  constructor(private auth: AuthService) {}

  ngOnInit() {
    const rawUser = localStorage.getItem('user');
    if (!rawUser) return;

    this.user = JSON.parse(rawUser);
  }

  save() {
    this.auth.updateUser(this.user.id, this.user)
      .subscribe(updatedUser => {

        localStorage.setItem('user', JSON.stringify(updatedUser));

        this.successMessage = 'Profil mis à jour avec succès ';

        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      });
  }
}
