import {Component, Input, OnChanges, OnInit, SimpleChanges, ChangeDetectorRef, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';
import { Store } from '@ngrx/store';
import { selectFavorites } from '../../store/favorites.selectors';
import { addFavorite } from '../../store/favorites.actions';
import {ApplicationsService} from '../../services/applications';

@Component({
  selector: 'app-job-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './job-item.html',
  styleUrl: './job-item.css'

})
export class JobItemComponent implements OnChanges, OnInit {
  @Input() job: any;
  favorites: any[] = [];
  isAlreadyApplied = false;

  constructor(
    public auth: AuthService,
    private store: Store,
    private applicationsService: ApplicationsService,
    private cdr: ChangeDetectorRef
  ) {
    this.store.select(selectFavorites)
      .subscribe(favs => {
        this.favorites = favs;
      });
  }

  ngOnInit() {
    this.checkIfApplied();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['job']) {
      this.isAlreadyApplied = false;
    }

    if (changes['job'] && this.job) {
      this.checkIfApplied();
    }
  }

  get locations(): string {
    return this.job?.locations?.map((l: any) => l.name).join(', ') || 'Non spécifiée';
  }

  get publicationDate(): string {
    if (!this.job?.publication_date) return 'Non spécifiée';

    const date = new Date(this.job.publication_date);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  get shortDescription(): string {
    if (!this.job?.contents) return 'Description non disponible';

    const text = this.job.contents.replace(/<[^>]*>/g, '');

    return text.length > 150 ? text.substring(0, 150) + '...' : text;
  }

  get salary(): string | null {
    if (!this.job?.salaries || this.job.salaries.length === 0) {
      return null;
    }

    const salary = this.job.salaries[0];
    let salaryText = '';

    if (salary.min && salary.max) {
      salaryText = `${salary.min} - ${salary.max}`;
    } else if (salary.min) {
      salaryText = `À partir de ${salary.min}`;
    } else if (salary.max) {
      salaryText = `Jusqu'à ${salary.max}`;
    }

    if (salary.currency) {
      salaryText += ` ${salary.currency}`;
    }

    return salaryText || null;
  }

  get isFavorite(): boolean {
    return this.favorites.some(f => f.offerId === this.job?.id);
  }

  addToFavorites() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user?.id || this.isFavorite) return;

    const favorite = {
      userId: parseInt(user.id),
      offerId: this.job.id,
      title: this.job.name,
      company: this.job.company?.name,
      location: this.locations
    };

    this.store.dispatch(addFavorite({ favorite }));
  }

  openOffer() {
    if (this.job?.refs?.landing_page) {
      window.open(this.job.refs.landing_page, '_blank');
    }
  }

  followApplication() {
    if (this.isAlreadyApplied || !this.auth.isLoggedIn()) return;

    const user = JSON.parse(localStorage.getItem('user')!);

    const application = {
      userId: parseInt(user.id),
      offerId: this.job.id,
      apiSource: 'adzuna',
      title: this.job.name,
      company: this.job.company?.name,
      location: this.locations,
      url: this.job.refs?.landing_page,
      status: 'en_attente',
      notes: '',
      dateAdded: new Date().toISOString()
    };

    this.applicationsService.add(application)
      .subscribe({
        next: (response) => {
          this.isAlreadyApplied = true;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Erreur ajout application:', err);
        }
      });
  }

  private checkIfApplied() {
    if (!this.auth.isLoggedIn() || !this.job) return;

    const user = JSON.parse(localStorage.getItem('user')!);
    const userId = parseInt(user.id);

    this.applicationsService
      .exists(userId, this.job.id)
      .subscribe({
        next: (res) => {
          this.isAlreadyApplied = res === true;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(' Erreur dans exists:', err);
        }
      });
  }

   showDetails = signal(false);

  toggleDetails(){
    this.showDetails=signal(true);
  }

}
