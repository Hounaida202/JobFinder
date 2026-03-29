import { Component, signal } from '@angular/core';
import { JobsService } from '../../services/jobs';
import { JobListComponent } from '../job-list/job-list';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-jobs-page',
  standalone: true,
  imports: [CommonModule, JobListComponent],
  templateUrl:'./job-page.html',
  styleUrl:'./job-page.css'
})
export class JobsPageComponent {

  jobs = signal<any[]>([]);
  filteredJobs = signal<any[]>([]);
  page = signal(1);
  totalPages = signal(1);

  constructor(private jobsService: JobsService) {
    this.loadJobs();
  }

  loadJobs() {
    this.jobsService.getJobs(this.page()).subscribe(res => {
      this.jobs.set(res.results);
      this.filteredJobs.set(res.results);
      this.totalPages.set(res.page_count);
    });
  }

  onSearch(event: any) {
    const value = event.target.value.toLowerCase();

    this.filteredJobs.set(
      this.jobs().filter(job =>
        job.name.toLowerCase().includes(value) ||
        job.locations.some((l: any) =>
          l.name.toLowerCase().includes(value)
        )
      )
    );
  }

  next() {
    if (this.page() < this.totalPages()) {
      this.page.update(p => p + 1);
      this.loadJobs();
    }
  }

  prev() {
    if (this.page() > 1) {
      this.page.update(p => p - 1);
      this.loadJobs();
    }
  }

  isLastPage() {
    return this.page() === this.totalPages();
  }
}
