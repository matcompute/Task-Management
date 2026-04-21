import { Injectable } from '@angular/core';
import axios from 'axios';

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  display_name: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: AuthUser;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8000/api';

  get token(): string | null {
    return localStorage.getItem('access_token');
  }

  get currentUser(): AuthUser | null {
    const stored = localStorage.getItem('task_user');
    if (!stored) {
      return null;
    }

    try {
      return JSON.parse(stored);
    } catch {
      this.logout();
      return null;
    }
  }

  isAuthenticated(): boolean {
    return Boolean(this.token && this.currentUser);
  }

  async register(payload: any): Promise<AuthResponse> {
    const response = await axios.post<AuthResponse>(`${this.apiUrl}/auth/register/`, payload);
    this.persist(response.data);
    return response.data;
  }

  async login(username: string, password: string): Promise<AuthResponse> {
    const response = await axios.post<AuthResponse>(`${this.apiUrl}/auth/login/`, { username, password });
    this.persist(response.data);
    return response.data;
  }

  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('task_user');
  }

  private persist(data: AuthResponse): void {
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    localStorage.setItem('task_user', JSON.stringify(data.user));
  }
}
