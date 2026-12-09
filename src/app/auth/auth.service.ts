import { Injectable, signal } from '@angular/core';

const DEMO_USERNAME = 'demo';
const DEMO_PASSWORD = 'allowedUser123!';
const SESSION_KEY = 'employee-management.demo-session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authenticated = signal(
    sessionStorage.getItem(SESSION_KEY) === 'active',
  );

  readonly isAuthenticated = this.authenticated.asReadonly();

  login(username: string, password: string): boolean {
    if (username.trim() !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
      return false;
    }

    sessionStorage.setItem(SESSION_KEY, 'active');
    this.authenticated.set(true);
    return true;
  }
}