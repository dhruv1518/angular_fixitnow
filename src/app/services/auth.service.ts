import { Injectable, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { User } from '../models/service-provider.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private platformId = inject(PLATFORM_ID);

  private currentUser = signal<User | null>(null);

  isLoggedIn = computed(() => this.currentUser() !== null);
  user = computed(() => this.currentUser());

  private registeredUsers: { email: string; password: string; user: User }[] = [
    {
      email: 'demo@fixitnow.com',
      password: 'demo123',
      user: { id: 'u1', name: 'Dhruv Patel', email: 'demo@fixitnow.com', phone: '9898989898' }
    }
  ];

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('fixitnow_user');
      if (saved) {
        try {
          this.currentUser.set(JSON.parse(saved));
        } catch {
          localStorage.removeItem('fixitnow_user');
        }
      }
    }
  }

  login(email: string, password: string): { success: boolean; message: string } {
    const found = this.registeredUsers.find(
      u => u.email === email && u.password === password
    );

    if (found) {
      this.currentUser.set(found.user);
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('fixitnow_user', JSON.stringify(found.user));
      }
      return { success: true, message: 'Login successful!' };
    }

    return { success: false, message: 'Invalid email or password.' };
  }

  register(name: string, email: string, phone: string, password: string): { success: boolean; message: string } {
    const exists = this.registeredUsers.some(u => u.email === email);

    if (exists) {
      return { success: false, message: 'Email already registered.' };
    }

    const newUser: User = {
      id: 'u' + (this.registeredUsers.length + 1),
      name,
      email,
      phone
    };

    this.registeredUsers.push({ email, password, user: newUser });
    this.currentUser.set(newUser);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('fixitnow_user', JSON.stringify(newUser));
    }

    return { success: true, message: 'Registration successful!' };
  }

  logout(): void {
    this.currentUser.set(null);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('fixitnow_user');
    }
  }
}
