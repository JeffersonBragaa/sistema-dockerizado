import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { ApiResponse, LoginResponse, CadastroRequest, LoginRequest } from '../models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private api = 'http://localhost:3000/auth';
  private TOKEN_KEY = 'token';

  constructor(private http: HttpClient, private router: Router) {}

  login(credentials: LoginRequest): Observable<ApiResponse<LoginResponse>> {
    return this.http.post<ApiResponse<LoginResponse>>(`${this.api}/login`, credentials).pipe(
      tap((response) => {
        if (response.success && response.dados?.token) {
          localStorage.setItem(this.TOKEN_KEY, response.dados.token);
        }
      })
    );
  }

  cadastro(data: CadastroRequest): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(`${this.api}/cadastro`, data);
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
