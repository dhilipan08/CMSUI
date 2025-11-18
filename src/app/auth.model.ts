export interface SignupRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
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
