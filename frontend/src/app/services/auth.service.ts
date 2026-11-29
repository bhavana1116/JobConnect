import { Injectable } from '@angular/core';

export interface CurrentUser { name: string; email: string; role: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  save(token: string, user: CurrentUser): void {
    localStorage.setItem('jc_token', token);
    localStorage.setItem('jc_user', JSON.stringify(user));
  }
  get user(): CurrentUser | null {
    try { return JSON.parse(localStorage.getItem('jc_user') || 'null') as CurrentUser | null; }
    catch { return null; }
  }
  get isLoggedIn(): boolean { return !!localStorage.getItem('jc_token'); }
  get isAdmin(): boolean { return this.user?.role === 'admin'; }
  logout(): void { localStorage.removeItem('jc_token'); localStorage.removeItem('jc_user'); }
}
