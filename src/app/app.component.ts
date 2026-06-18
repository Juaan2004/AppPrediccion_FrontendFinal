import { Component } from '@angular/core';
import {
  Router,
  RouterOutlet,
  RouterLink,
  RouterLinkActive,
  NavigationEnd
} from '@angular/router';
import { NgIf } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgIf
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  showMenu = false;

  currentModuleLabel = 'Análisis Histórico';
  currentPeriodLabel = '2014 - 2024';

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const url = event.urlAfterRedirects;
        this.actualizarLayout(url);
      });
  }

  private actualizarLayout(url: string): void {
    this.showMenu = !url.includes('/login');

    if (url.includes('/admin')) {
      if (!this.isAdmin) {
        this.router.navigate(['/predictions']);
        return;
      }

      this.currentModuleLabel = 'Panel Admin';
      this.currentPeriodLabel = 'Solo ADMIN';
      return;
    }

    if (url.includes('/predictions')) {
      this.currentModuleLabel = 'Proyecciones';
      this.currentPeriodLabel = '2023 - 2024';
      return;
    }

    if (url.includes('/historical')) {
      this.currentModuleLabel = 'Análisis Histórico';
      this.currentPeriodLabel = '2014 - 2024';
      return;
    }

    if (url.includes('/vistas')) {
      this.currentModuleLabel = 'Vistas comparativas';
      this.currentPeriodLabel = 'Hist. vs Predicho';
      return;
    }

    if (url.includes('/simulator')) {
      this.currentModuleLabel = 'Simulador';
      this.currentPeriodLabel = 'GPC · Población';
      return;
    }

    this.currentModuleLabel = 'EcoPredict';
    this.currentPeriodLabel = 'Sistema predictivo';
  }

  get isAdmin(): boolean {
    const payload = this.getTokenPayload();

    if (!payload) {
      return false;
    }

    const role =
      payload.role ||
      payload.rol ||
      payload.nombreRol ||
      payload.authority ||
      payload.authorities ||
      payload.roles;

    if (Array.isArray(role)) {
      return role.some((item: any) =>
        String(item).toUpperCase().includes('ADMIN')
      );
    }

    return String(role).toUpperCase().includes('ADMIN');
  }

  get currentUserLabel(): string {
    const payload = this.getTokenPayload();

    if (!payload) {
      return 'usuario';
    }

    const correo =
      payload.sub ||
      payload.correo ||
      payload.email ||
      payload.username;

    if (!correo) {
      return this.isAdmin ? 'admin01' : 'usuario';
    }

    return String(correo).split('@')[0];
  }

  private getTokenPayload(): any | null {
    const token = localStorage.getItem('jwttoken');

    if (!token) {
      return null;
    }

    try {
      const payloadBase64 = token.split('.')[1];

      if (!payloadBase64) {
        return null;
      }

      const base64 = payloadBase64
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(char => {
            return '%' + ('00' + char.charCodeAt(0).toString(16)).slice(-2);
          })
          .join('')
      );

      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('No se pudo leer el token JWT:', error);
      return null;
    }
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}