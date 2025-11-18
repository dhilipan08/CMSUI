import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { SignupRequest, OtpRequest, ApiResponse } from '../models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'https://localhost:7175/api/User';
  private useMockData = false; // Set to false when backend is ready

  constructor(private http: HttpClient) {}

  signup(data: SignupRequest): Observable<ApiResponse> {
    if (this.useMockData) {
      // Mock successful response
      return of({ success: true, message: 'Signup successful' }).pipe(delay(1000));
    }
    return this.http.post<ApiResponse>(`${this.baseUrl}/signup`, data);
  }

  sendOtp(email: string): Observable<ApiResponse> {
    if (this.useMockData) {
      return of({ success: true, message: 'OTP sent successfully' }).pipe(delay(500));
    }
    return this.http.post<ApiResponse>(`${this.baseUrl}/send-otp`, { email });
  }

  verifyOtp(data: OtpRequest): Observable<ApiResponse> {
    if (this.useMockData) {
      return of({ success: true, message: 'OTP verified successfully' }).pipe(delay(1000));
    }
    return this.http.post<ApiResponse>(`${this.baseUrl}/verify-otp`, data);
  }
}