import { Routes } from '@angular/router';
import { SignupComponent } from '../signup/signup';
import { OtpVerificationComponent } from '../otp-verification/otp-verification';

export const authRoutes: Routes = [
  { path: 'signup', component: SignupComponent },
  { path: 'otp', component: OtpVerificationComponent },
  { path: '', redirectTo: 'signup', pathMatch: 'full' }
];
