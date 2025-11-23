import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginRequest, AuthResponse } from '../models/auth.model';
import { TokenStorageService } from './token-storage.service';

const API_URL = 'http://localhost:8080/api/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(
    private http: HttpClient,
    private tokenStorage: TokenStorageService
  ) { }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${API_URL}/signin`, credentials).pipe(
      tap(response => {
        if (response.token) {
          this.tokenStorage.saveToken(response.token);
          this.tokenStorage.saveUser({
            username: response.username,
            email: response.email,
            roles: response.roles
          });
        }
      })
    );
  }

  register(user: { username: string; email: string; password: string }): Observable<any> {
    return this.http.post(`${API_URL}/signup`, user);
  }

  logout(): void {
    this.tokenStorage.signOut();
  }

  isAuthenticated(): boolean {
    return this.tokenStorage.isLoggedIn();
  }

  getCurrentUser(): any {
    return this.tokenStorage.getUser();
  }
}

