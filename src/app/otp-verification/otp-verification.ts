import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-otp-verification',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './otp-verification.html',
  styleUrls: ['./otp-verification.css']
})
export class OtpVerificationComponent implements OnInit {
  otp: string = '';
  email = '';
  timeLeft = 90; // 1:30 minutes
  timer: any;
  isLoading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Get email from URL
    this.email = this.route.snapshot.queryParams['email'] || '';
    if (!this.email) {
      this.router.navigate(['/auth/signup']);
      return;
    }
    this.startTimer();
  }

  startTimer() {
    this.timer = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--;
      } else {
        clearInterval(this.timer);
      }
    }, 1000);
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  resendOtp() {
    this.authService.sendOtp(this.email).subscribe({
      next: () => {
        this.timeLeft = 90;
        this.startTimer();
        this.otp = '';
      },
      error: () => {
        this.errorMessage = 'Failed to resend OTP.';
      }
    });
  }

  onSubmit() {
    if (this.otp.length === 6) {
      this.isLoading = true;
      this.errorMessage = '';

      this.authService.verifyOtp({ email: this.email, otp: this.otp }).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          console.log('OTP verification success:', response);
          this.router.navigate(['/dashboard']);
        },
        error: (error: any) => {
          this.isLoading = false;
          console.log('OTP verification error:', error);
          this.errorMessage = 'Invalid OTP. Please try again.';
          this.otp = '';
        }
      });
    } else {
      this.errorMessage = 'Please enter a valid 6-digit OTP.';
    }
  }
}
