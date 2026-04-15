export interface AuthModel {
  message?: string;
  email?: string;
  userName?: string;
  roles?: string[];
  token?: string;
  expiration?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  age: number;
  password: string;
  confirmPassword?: string;
}

export interface UserProfile {
  email: string;
  firstName: string;
  lastName: string;
  userName: string;
  age: number;
}

export interface UpdateProfileRequest {
  firstName: string;
  lastName: string;
  userName: string;
  age: number;
}
