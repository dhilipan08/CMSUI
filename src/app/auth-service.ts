import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SignupRequest, OtpRequest, ApiResponse } from './auth/models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'https://localhost:7175/api/User';

  constructor(private http: HttpClient) {}

  signup(data: SignupRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/signup`, data);
  }

  sendOtp(email: string): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/send-otp`, { email });
  }

  verifyOtp(data: OtpRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/verify-otp`, data, { responseType: 'text' });
  }
}
