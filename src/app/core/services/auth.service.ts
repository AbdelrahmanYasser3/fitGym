import { Injectable, signal, computed } from '@angular/core';
import { User, LoginRequest, RegisterRequest } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = signal<User | null>(null);
  private isAuthenticated = signal(false);

  user = this.currentUser.asReadonly();
  loggedIn = this.isAuthenticated.asReadonly();

  private mockUser: User = {
    id: 1,
    fullName: 'Ahmed Hassan',
    email: 'ahmed@actfit.com',
    phone: '+20 123 456 7890',
    avatar: '',
    membershipStatus: 'active',
    membershipProgress: 72,
    membershipEndDate: '2026-06-15',
    isAdmin: false,
    location: 'Cairo, Egypt',
  };

  constructor() {
    const saved = localStorage.getItem('actfit_user');
    if (saved) {
      this.currentUser.set(JSON.parse(saved));
      this.isAuthenticated.set(true);
    }
  }

  login(req: LoginRequest): boolean {
    this.currentUser.set(this.mockUser);
    this.isAuthenticated.set(true);
    localStorage.setItem('actfit_user', JSON.stringify(this.mockUser));
    return true;
  }

  register(req: RegisterRequest): boolean {
    const newUser: User = {
      ...this.mockUser,
      fullName: req.fullName,
      email: req.email,
      phone: req.phone,
    };
    this.currentUser.set(newUser);
    this.isAuthenticated.set(true);
    localStorage.setItem('actfit_user', JSON.stringify(newUser));
    return true;
  }

  loginAsAdmin(): void {
    const admin = { ...this.mockUser, isAdmin: true, fullName: 'Admin User' };
    this.currentUser.set(admin);
    this.isAuthenticated.set(true);
    localStorage.setItem('actfit_user', JSON.stringify(admin));
  }

  updateUser(updates: Partial<Pick<User, 'fullName' | 'email' | 'phone' | 'location'>>): void {
    const u = this.currentUser();
    if (!u) return;
    const updated = { ...u, ...updates };
    this.currentUser.set(updated);
    localStorage.setItem('actfit_user', JSON.stringify(updated));
  }

  logout(): void {
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
    localStorage.removeItem('actfit_user');
  }
}
