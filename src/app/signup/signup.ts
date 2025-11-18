import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {
  signupForm: FormGroup;
  message = '';
  isLoading = false;

  constructor(
    private fb: FormBuilder, 
    private authService: AuthService,
    private router: Router
  ) {
    // Create form with validation
    this.signupForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.signupForm.valid) {
      this.isLoading = true;
      
      // Get form data
      const formData = this.signupForm.value;
      const signupData = {
        fullName: formData.fullName,
        email: formData.email,
        phoneNumber: +formData.phoneNumber, // Convert to number
        password: formData.password
      };

      // Call signup service
      this.authService.signup(signupData).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          // Go to OTP page
          this.router.navigate(['/auth/otp'], { 
            queryParams: { email: signupData.email } 
          });
        },
        error: (error: any) => {
          this.isLoading = false;
          this.message = 'Signup failed. Please try again.';
        }
      });
    } else {
      this.message = 'Please fill all fields correctly.';
    }
  }
}
