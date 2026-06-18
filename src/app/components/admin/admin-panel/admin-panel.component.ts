import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  AdminService,
  CrearUsuarioRequest,
  LogDTO,
  UsuarioDTO
} from '../../../core/services/admin.service';

interface AdminUser {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  rol: 'ADMIN' | 'USER';
  estado: 'Activo' | 'Inactivo';
  fechaRegistro: string;
}

interface ActivityLog {
  accion: string;
  usuario: string;
  modulo: string;
  fecha: string;
}

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.scss']
})
export class AdminPanelComponent implements OnInit {

  nombre = '';
  apellido = '';
  correo = '';
  contrasena = '';
  rol: 'ADMIN' | 'USER' = 'USER';

  roleFilter = 'Todos';

  successMessage = '';
  errorMessage = '';

  loadingRegister = false;
  loadingUsers = false;
  loadingLogs = false;
  loadingActionId: number | null = null;

  users: AdminUser[] = [];
  activityLogs: ActivityLog[] = [];

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
    this.cargarLogs();
  }

  cargarUsuarios(): void {
    this.loadingUsers = true;
    this.errorMessage = '';

    this.adminService.listarUsuarios().subscribe({
      next: (data) => {
        console.log('Usuarios desde backend:', data);

        this.users = (data ?? [])
          .map(user => this.mapearUsuario(user))
          .sort((a, b) => b.id - a.id);

        this.loadingUsers = false;
      },
      error: (error) => {
        console.error('Error listando usuarios:', error);
        this.loadingUsers = false;

        if (error.status === 401) {
          this.errorMessage = 'Tu sesión expiró. Vuelve a iniciar sesión.';
        } else if (error.status === 403) {
          this.errorMessage = 'Tu usuario no tiene permisos para ver usuarios.';
        } else {
          this.errorMessage = 'No se pudo cargar la lista de usuarios.';
        }
      }
    });
  }

  cargarLogs(): void {
    this.loadingLogs = true;

    this.adminService.listarLogs().subscribe({
      next: (data) => {
        console.log('Logs desde backend:', data);

        this.activityLogs = (data ?? [])
          .map(log => this.mapearLog(log))
          .slice(0, 10);

        this.loadingLogs = false;
      },
      error: (error) => {
        console.error('Error cargando logs:', error);
        this.loadingLogs = false;
      }
    });
  }

  mapearUsuario(user: UsuarioDTO): AdminUser {
    const nombreRol = (user.nombreRol ?? '').toUpperCase();

    const rol: 'ADMIN' | 'USER' = nombreRol.includes('ADMIN') || user.idRol === 1
      ? 'ADMIN'
      : 'USER';

    return {
      id: Number(user.id),
      nombre: user.nombre,
      apellido: user.apellido,
      correo: user.correo,
      rol,
      estado: user.activo ? 'Activo' : 'Inactivo',
      fechaRegistro: this.formatearFecha(user.registro)
    };
  }

  mapearLog(log: LogDTO): ActivityLog {
    return {
      accion: this.formatearAccion(log.accion),
      usuario: log.correo || 'Usuario no identificado',
      modulo: this.obtenerModuloPorAccion(log.accion),
      fecha: this.formatearFecha(log.fechaAccion)
    };
  }

  registerUser(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (!this.nombre.trim() || !this.apellido.trim() || !this.correo.trim() || !this.contrasena.trim()) {
      this.errorMessage = 'Completa todos los campos obligatorios.';
      return;
    }

    if (!this.correo.includes('@')) {
      this.errorMessage = 'Ingresa un correo válido.';
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#_-]).{8,}$/;

    if (!passwordRegex.test(this.contrasena)) {
      this.errorMessage = 'La contraseña debe tener mínimo 8 caracteres, una mayúscula, una minúscula, un número y un símbolo.';
      return;
    }

    const request: CrearUsuarioRequest = {
      nombre: this.nombre.trim(),
      apellido: this.apellido.trim(),
      correo: this.correo.trim(),
      contrasena: this.contrasena,
      idRol: this.rol === 'ADMIN' ? 1 : 2
    };

    this.loadingRegister = true;

    console.log('Registrando usuario:', request);

    this.adminService.registrarUsuario(request).subscribe({
      next: (response) => {
        console.log('Usuario creado desde backend:', response);

        this.successMessage = 'Usuario registrado correctamente.';
        this.errorMessage = '';

        this.nombre = '';
        this.apellido = '';
        this.correo = '';
        this.contrasena = '';
        this.rol = 'USER';

        this.loadingRegister = false;

        this.cargarUsuarios();
        this.cargarLogs();
      },
      error: (error) => {
        console.error('Error registrando usuario:', error);

        this.loadingRegister = false;

        if (error.status === 401) {
          this.errorMessage = 'Tu sesión expiró. Vuelve a iniciar sesión.';
        } else if (error.status === 403) {
          this.errorMessage = 'Tu usuario no tiene permiso para registrar usuarios.';
        } else if (error.status === 400) {
          this.errorMessage = 'No se pudo registrar el usuario. Verifica el correo o la contraseña.';
        } else {
          this.errorMessage = 'No se pudo registrar el usuario en el backend.';
        }
      }
    });
  }

  desactivarUsuario(user: AdminUser): void {
    if (user.estado === 'Inactivo') {
      return;
    }

    const confirmar = confirm(`¿Deseas inactivar al usuario ${user.nombre} ${user.apellido}?`);

    if (!confirmar) {
      return;
    }

    this.loadingActionId = user.id;
    this.successMessage = '';
    this.errorMessage = '';

    this.adminService.desactivarUsuario(user.id).subscribe({
      next: () => {
        this.successMessage = 'Usuario inactivado correctamente.';
        this.loadingActionId = null;

        this.cargarUsuarios();
        this.cargarLogs();
      },
      error: (error) => {
        console.error('Error inactivando usuario:', error);

        this.loadingActionId = null;

        if (error.status === 401) {
          this.errorMessage = 'Tu sesión expiró. Vuelve a iniciar sesión.';
        } else if (error.status === 403) {
          this.errorMessage = 'Tu usuario no tiene permiso para inactivar usuarios.';
        } else {
          this.errorMessage = 'No se pudo inactivar el usuario.';
        }
      }
    });
  }

  get filteredUsers(): AdminUser[] {
    if (this.roleFilter === 'Todos') {
      return this.users;
    }

    return this.users.filter(user => user.rol === this.roleFilter);
  }

  get totalUsers(): number {
    return this.users.length;
  }

  get activeUsers(): number {
    return this.users.filter(user => user.estado === 'Activo').length;
  }

  get adminUsers(): number {
    return this.users.filter(user => user.rol === 'ADMIN').length;
  }

  formatearFecha(fecha: string): string {
    if (!fecha) {
      return '-';
    }

    const date = new Date(fecha);

    if (isNaN(date.getTime())) {
      return fecha;
    }

    return date.toLocaleDateString('es-PE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  formatearAccion(accion: string): string {
    if (!accion) {
      return 'Acción registrada';
    }

    return accion
      .replaceAll('_', ' ')
      .toLowerCase()
      .replace(/\b\w/g, letra => letra.toUpperCase());
  }

  obtenerModuloPorAccion(accion: string): string {
    const value = (accion ?? '').toUpperCase();

    if (value.includes('USUARIO')) {
      return 'Herramientas';
    }

    if (value.includes('PREDICCION') || value.includes('SIMULACION')) {
      return 'Simulador';
    }

    if (value.includes('VISTA')) {
      return 'Vistas';
    }

    return 'Sistema';
  }
}