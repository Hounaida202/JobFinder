import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobItemComponent } from '../job-item/job-item';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule, JobItemComponent],
  templateUrl:'./job-list.html',
  styleUrl:'./job-list.css'
})
export class JobListComponent  {
  @Input() jobs: any[] = [];

}
