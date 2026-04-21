import { Component, OnInit } from '@angular/core';
import { AuthService, AuthUser } from '../services/auth.service';

@Component({
  selector: 'app-root',
  template: `
    <main class="shell">
      <header class="topbar">
        <div>
          <h1>Task Management</h1>
          <p>Plan work, assign tasks, and track progress.</p>
        </div>
        <div *ngIf="user" class="userbar">
          <span>{{ user.display_name || user.username }}</span>
          <button type="button" class="ghost" (click)="logout()">Logout</button>
        </div>
      </header>

      <section *ngIf="!user" class="auth-layout">
        <div class="auth-panel">
          <div class="tabs">
            <button type="button" [class.active]="mode === 'login'" (click)="mode = 'login'">Login</button>
            <button type="button" [class.active]="mode === 'register'" (click)="mode = 'register'">Register</button>
          </div>

          <form *ngIf="mode === 'login'" (ngSubmit)="login()" class="auth-form">
            <label>
              Username
              <input name="loginUsername" [(ngModel)]="loginForm.username" required autocomplete="username">
            </label>
            <label>
              Password
              <input name="loginPassword" type="password" [(ngModel)]="loginForm.password" required autocomplete="current-password">
            </label>
            <button type="submit" class="primary" [disabled]="busy">{{ busy ? 'Signing in...' : 'Login' }}</button>
          </form>

          <form *ngIf="mode === 'register'" (ngSubmit)="register()" class="auth-form">
            <label>
              Username
              <input name="registerUsername" [(ngModel)]="registerForm.username" required autocomplete="username">
            </label>
            <label>
              Email
              <input name="registerEmail" type="email" [(ngModel)]="registerForm.email" autocomplete="email">
            </label>
            <label>
              First Name
              <input name="registerFirstName" [(ngModel)]="registerForm.first_name" autocomplete="given-name">
            </label>
            <label>
              Password
              <input name="registerPassword" type="password" [(ngModel)]="registerForm.password" required autocomplete="new-password">
            </label>
            <button type="submit" class="primary" [disabled]="busy">{{ busy ? 'Creating...' : 'Create Account' }}</button>
          </form>

          <p *ngIf="error" class="error">{{ error }}</p>
        </div>
      </section>

      <app-task-list *ngIf="user"></app-task-list>
    </main>
  `,
  styles: [`
    .shell {
      min-height: 100vh;
    }

    .topbar {
      align-items: center;
      background: #12233f;
      color: #fff;
      display: flex;
      justify-content: space-between;
      padding: 22px 32px;
    }

    h1 {
      font-size: 28px;
      margin: 0 0 4px;
    }

    p {
      margin: 0;
    }

    .userbar {
      align-items: center;
      display: flex;
      gap: 14px;
    }

    .auth-layout {
      display: grid;
      min-height: calc(100vh - 94px);
      place-items: center;
      padding: 24px;
    }

    .auth-panel {
      background: #fff;
      border: 1px solid #dce4f0;
      border-radius: 8px;
      box-shadow: 0 14px 36px rgba(18, 35, 63, 0.12);
      max-width: 440px;
      padding: 24px;
      width: 100%;
    }

    .tabs {
      background: #edf2f8;
      border-radius: 8px;
      display: grid;
      gap: 6px;
      grid-template-columns: 1fr 1fr;
      margin-bottom: 22px;
      padding: 5px;
    }

    .tabs button {
      background: transparent;
      color: #33435f;
      cursor: pointer;
      padding: 10px;
    }

    .tabs button.active {
      background: #fff;
      box-shadow: 0 3px 10px rgba(18, 35, 63, 0.1);
      color: #12233f;
      font-weight: 700;
    }

    .auth-form {
      display: grid;
      gap: 14px;
    }

    label {
      color: #33435f;
      display: grid;
      font-size: 14px;
      gap: 7px;
    }

    .primary {
      background: #2563eb;
      color: #fff;
      cursor: pointer;
      font-weight: 700;
      margin-top: 6px;
      padding: 12px;
    }

    .primary:disabled {
      cursor: wait;
      opacity: 0.7;
    }

    .ghost {
      background: rgba(255, 255, 255, 0.12);
      color: #fff;
      cursor: pointer;
      padding: 9px 14px;
    }

    .error {
      background: #fee2e2;
      border-radius: 6px;
      color: #991b1b;
      margin-top: 16px;
      padding: 10px;
    }
  `]
})
export class AppComponent implements OnInit {
  user: AuthUser | null = null;
  mode: 'login' | 'register' = 'login';
  busy = false;
  error = '';

  loginForm = {
    username: '',
    password: ''
  };

  registerForm = {
    username: '',
    email: '',
    first_name: '',
    password: ''
  };

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.user = this.authService.currentUser;
  }

  async login(): Promise<void> {
    this.error = '';
    this.busy = true;

    try {
      const response = await this.authService.login(this.loginForm.username, this.loginForm.password);
      this.user = response.user;
    } catch (error: any) {
      this.error = error.response?.data?.detail || 'Login failed';
    } finally {
      this.busy = false;
    }
  }

  async register(): Promise<void> {
    this.error = '';
    this.busy = true;

    try {
      const response = await this.authService.register(this.registerForm);
      this.user = response.user;
    } catch (error: any) {
      const data = error.response?.data;
      this.error = data?.detail || data?.username?.[0] || data?.email?.[0] || data?.password?.[0] || 'Registration failed';
    } finally {
      this.busy = false;
    }
  }

  logout(): void {
    this.authService.logout();
    this.user = null;
  }
}
