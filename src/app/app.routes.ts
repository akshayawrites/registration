import { Routes } from '@angular/router';
import { RegistrationFormComponent } from './registration-form/registration-form';
import { UserInfoComponent } from './user-info/user-info';

export const routes: Routes = [
  { path: '', component: RegistrationFormComponent },
  { path: 'info', component: UserInfoComponent },
  { path: '**', redirectTo: '' }
];