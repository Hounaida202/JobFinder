import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import { ApplicationsService } from '../../services/applications';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  templateUrl: './applications.html',
  styleUrl: './applications.css',
  imports: [CommonModule, FormsModule]
})
export class ApplicationsComponent implements OnInit {

  applications: any[] = [];

  constructor(private service: ApplicationsService , private dtecet : ChangeDetectorRef) {}
  ngOnInit() {
    const rawUser = localStorage.getItem('user');
    console.log('RAW USER:', rawUser);

    if (!rawUser) return;

    const user = JSON.parse(rawUser);
    const userId = parseInt(user.id);

    console.log('USER ID (number):', userId);

    this.service.getByUser(userId)
      .subscribe(data => {
        console.log('DATA RECEIVED:', data);
        this.applications = data;
        this.dtecet.detectChanges();
      });
  }


  updateStatus(app: any) {
    this.service.update(app.id, { status: app.status }).subscribe();
  }

  updateNotes(app: any) {
    this.service.update(app.id, { notes: app.notes }).subscribe();
  }

  remove(id: number) {
    this.service.remove(id).subscribe(() => {
      this.applications = this.applications.filter(a => a.id !== id);
    });
  }
}
