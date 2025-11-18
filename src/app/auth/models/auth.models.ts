export interface SignupRequest {
  fullName: string;
  email: string;
  password: string;
  phoneNumber: number;
}

export interface OtpRequest {
  email: string;
  otp: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
}