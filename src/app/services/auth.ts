import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, Observable } from 'rxjs';
import {
  AuthModel,
  LoginRequest,
  RegisterRequest,
  UpdateProfileRequest,
  UserProfile,
} from '../Models/auth/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly baseUrl = 'https://localhost:7024/api/Account';
  private readonly tokenKey = 'lab_token';
  private readonly authStateKey = 'lab_auth_state';

  private authStateSubject = new BehaviorSubject<AuthModel | null>(this.readAuthState());
  authState$ = this.authStateSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(payload: LoginRequest): Observable<AuthModel> {
    return this.http.post<any>(`${this.baseUrl}/login`, payload).pipe(
      map((response: any) => {
        const normalized = this.normalizeAuthModel(response);
        if (normalized?.token) {
          this.setSession(normalized);
        }
        return normalized;
      })
    );
  }

  register(payload: RegisterRequest): Observable<AuthModel> {
    return this.http.post<any>(`${this.baseUrl}/register`, payload).pipe(
      map((response: any) => {
        const normalized = this.normalizeAuthModel(response);
        if (normalized?.token) {
          this.setSession(normalized);
        }
        return normalized;
      })
    );
  }

  getCurrentUser(): Observable<UserProfile> {
    return this.http.get<UserProfile>(this.baseUrl);
  }

  updateProfile(payload: UpdateProfileRequest): Observable<UserProfile> {
    return this.http.put<UserProfile>(`${this.baseUrl}/update`, payload);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.authStateKey);
    this.authStateSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    return !!token;
  }

  getCurrentAuthState(): AuthModel | null {
    return this.authStateSubject.value;
  }

  setSession(auth: AuthModel): void {
    const normalized = this.normalizeAuthModel(auth);
    if (!normalized?.token) {
      return;
    }

    localStorage.setItem(this.tokenKey, normalized.token);
    localStorage.setItem(this.authStateKey, JSON.stringify(normalized));
    this.authStateSubject.next(normalized);
  }

  private readAuthState(): AuthModel | null {
    const raw = localStorage.getItem(this.authStateKey);
    if (!raw) {
      return null;
    }

    try {
      return this.normalizeAuthModel(JSON.parse(raw));
    } catch {
      localStorage.removeItem(this.authStateKey);
      return null;
    }
  }

  private normalizeAuthModel(data: any): AuthModel {
    if (!data) {
      return {};
    }

    return {
      message: data.message ?? data.Message,
      email: data.email ?? data.Email,
      userName: data.userName ?? data.UserName,
      roles: data.roles ?? data.Roles,
      token: data.token ?? data.Token,
      expiration: data.expiration ?? data.Expiration,
    };
  }
}
