import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { LoginRequest, LoginResponse, UserInfo } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private apiService: ApiService) {}

  login(loginRequest: LoginRequest): Observable<any> {
    return this.apiService.post<any>('/auth/login', loginRequest);
  }

  saveUserInfo(userInfo: UserInfo): void {
    localStorage.setItem('username', userInfo.username);
    localStorage.setItem('email', userInfo.email);
    localStorage.setItem('roles', userInfo.roles ?? '');
    localStorage.setItem('activo', String(userInfo.activo));
    localStorage.setItem('nombres', userInfo.nombres);
    localStorage.setItem('apellidos', userInfo.apellidos);
    localStorage.setItem('isAuthenticated', 'true');
  }

  getUserInfo(): UserInfo | null {
    const username = localStorage.getItem('username') ?? '';
    const email = localStorage.getItem('email') ?? '';
    const roles = localStorage.getItem('roles') ?? '';
    const activo = localStorage.getItem('activo') === 'true';
    const nombres = localStorage.getItem('nombres') ?? '';
    const apellidos = localStorage.getItem('apellidos') ?? '';

    if (username && email) {
      return { 
        email,
        username,
        nombres,
        apellidos,
        roles,
        activo
      };
    }

    return null;
  }

  logout(): void {
    localStorage.removeItem('username');
    localStorage.removeItem('email');
    localStorage.removeItem('role');
    localStorage.removeItem('isAuthenticated');
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('isAuthenticated') === 'true';
  }

  hasRole(role: string): boolean {
    const userRole = localStorage.getItem('role');
    return userRole === role;
  }

  hasAnyRole(roles: string[]): boolean {
    const userRole = localStorage.getItem('role');
    return userRole ? roles.includes(userRole) : false;
  }
}
