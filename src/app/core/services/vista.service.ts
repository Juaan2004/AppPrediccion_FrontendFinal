import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface VistaRequest {
  nombreVista: string;
  tipoVista: string;
  distritosId: number[];
  anioInicio: number;
}

export interface VistaLista {
  id: number;
  nombreVista: string;
  tipoVista: string;
  fechaCreacion: string;
}

export interface PrediccionVista {
  id: number;
  distritoId: number;
  nombreDistrito: string;
  anio: number;
  poblacion: number;
  gpc: number;
  cantidadResiduosReal: number | null;
  cantidadResiduosPred: number | null;
  errorAbsoluto: number | null;
}

export interface VistaDetalle {
  id: number;
  nombreVista: string;
  tipoVista: string;
  fechaCreacion: string;
  distritos: string[];
  anioInicio: number | null;
  predicciones: PrediccionVista[] | null;
  historicos: PrediccionVista[] | null;
}

@Injectable({
  providedIn: 'root'
})
export class VistaService {

  private baseUrl = `${environment.apiUrl}/api/general/vistas`;

  constructor(private http: HttpClient) {}

  crearVista(data: VistaRequest): Observable<VistaDetalle> {
    return this.http.post<VistaDetalle>(`${this.baseUrl}/CrearVista`, data);
  }

  listarVistas(): Observable<VistaLista[]> {
    return this.http.get<VistaLista[]>(`${this.baseUrl}/ListarVistas`);
  }

  detallesVista(id: number): Observable<VistaDetalle> {
    return this.http.get<VistaDetalle>(`${this.baseUrl}/ObtenerDetallesVista/${id}`);
  }

  eliminarVista(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/EliminarVistas/${id}`);
  }
}