import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  correo = '';
  contrasena = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(): void {
    const data = {
      correo: this.correo.trim(),
      contrasena: this.contrasena
    };

    this.authService.login(data).subscribe({
      next: (res: any) => {
        console.log('LOGIN OK', res);

        localStorage.setItem('token', res.jwttoken);
        localStorage.setItem('jwttoken', res.jwttoken);

        localStorage.setItem('userCorreo', data.correo);

        if (data.correo.toLowerCase() === 'admin@gmail.com') {
          localStorage.setItem('userRole', 'ADMIN');
        } else {
          localStorage.setItem('userRole', 'USER');
        }

        this.router.navigate(['/predictions']);
      },
      error: (err) => {
        console.error('LOGIN ERROR', err);
        alert('Correo o contraseña incorrectos');
      }
    });
  }
}