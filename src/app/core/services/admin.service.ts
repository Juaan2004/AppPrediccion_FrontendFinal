import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface UsuarioDTO {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  contrasena?: string;
  registro: string;
  idRol: number;
  nombreRol: string;
  activo: boolean;
}

export interface CrearUsuarioRequest {
  nombre: string;
  apellido: string;
  correo: string;
  contrasena: string;
  idRol: number;
}

export interface ActualizarRolRequest {
  idRol: number;
}

export interface LogDTO {
  accion: string;
  fechaAccion: string;
  correo: string;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private baseUrl = `${environment.apiUrl}/api/admin`;

  constructor(private http: HttpClient) {}

  listarUsuarios(): Observable<UsuarioDTO[]> {
    return this.http.get<UsuarioDTO[]>(`${this.baseUrl}/ListarUsuarios`);
  }

  registrarUsuario(data: CrearUsuarioRequest): Observable<UsuarioDTO> {
    return this.http.post<UsuarioDTO>(`${this.baseUrl}/RegistroDeNuevoUsuario`, data);
  }

  actualizarRolUsuario(id: number, idRol: number): Observable<UsuarioDTO> {
    return this.http.put<UsuarioDTO>(`${this.baseUrl}/ActualizarRolUsuario/${id}`, { idRol });
  }

  desactivarUsuario(id: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/EliminarUsuario/${id}`, {
      responseType: 'text'
    });
  }

  listarLogs(): Observable<LogDTO[]> {
    return this.http.get<LogDTO[]>(`${this.baseUrl}/logs/todos`);
  }
}