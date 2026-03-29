import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, switchMap } from 'rxjs/operators';
import * as FavoritesActions from './favorites.actions';
import { FavoritesService } from '../services/favorites';

@Injectable()
export class FavoritesEffects {

  private actions$ = inject(Actions);
  private favoritesService = inject(FavoritesService);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoritesActions.loadFavorites),
      switchMap(action =>
        this.favoritesService.getByUser(action.userId).pipe(
          map(favorites =>
            FavoritesActions.loadFavoritesSuccess({ favorites })
          )
        )
      )
    )
  );

  add$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoritesActions.addFavorite),
      switchMap(action =>
        this.favoritesService.add(action.favorite).pipe(
          map(favorite =>
            FavoritesActions.addFavoriteSuccess({ favorite })
          )
        )
      )
    )
  );

  remove$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoritesActions.removeFavorite),
      switchMap(action =>
        this.favoritesService.remove(action.id).pipe(
          map(() =>
            FavoritesActions.removeFavoriteSuccess({ id: action.id })
          )
        )
      )
    )
  );
}
