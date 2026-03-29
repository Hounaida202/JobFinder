import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import * as FavoritesActions from '../../store/favorites.actions';

@Component({
  selector: 'app-favorites-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'

})
export class FavoritesComponent {
  favorites: any[] = [];

  constructor(private store: Store) {
    this.store.select(state => (state as any).favorites.favorites).subscribe(favs => {
      this.favorites = favs;
    });
  }

  removeFromFavorites(id: number) {
    this.store.dispatch(FavoritesActions.removeFavorite({ id }));
  }
}
