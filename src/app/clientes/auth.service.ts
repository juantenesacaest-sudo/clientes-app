import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly tokenKey = 'clientes-app-token';
  private token: string | null = null;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  obtenerToken(): string | null {
    if (this.token) {
      return this.token;
    }

    if (isPlatformBrowser(this.platformId)) {
      this.token = localStorage.getItem(this.tokenKey);
    }

    return this.token;
  }
}
