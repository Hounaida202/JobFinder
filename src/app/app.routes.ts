import { Routes } from '@angular/router';
import {JobsPageComponent} from './components/job-page/job-page';
import {AuthGuard} from './guards/auth.guard';
import {FavoritesComponent} from './components/favorites/favorites';
import {SignupComponent} from './components/auth/signup/signup';
import {LoginComponent} from './components/auth/login/login';
import {ProfileComponent} from './components/profile/profile';
import {ApplicationsComponent} from './components/applications/applications';

export const routes: Routes = [{ path: '', component: JobsPageComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'favorites', component: FavoritesComponent, canActivate: [AuthGuard] },
  {
    path: 'applications',
    component: ApplicationsComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: '' }

];
