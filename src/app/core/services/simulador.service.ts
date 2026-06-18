import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface SimuladorRequest {
  usuarioId: number;
  distritoId: number;
  anioInput: number;
  poblacionInput: number;
  gpcInput: number;
}

export interface PrediccionFinal {
  id: number;
  distritoId: number;
  distrito: string;
  anioInput: number;
  poblacionInput: number;
  gpcInput: number;
  cantidadResiduosPred: number;
}

export interface EvolucionPrediccion {
  anio: number;
  cantidadResiduosPred: number;
}

export interface SimuladorResponse {
  prediccionFinal: PrediccionFinal;
  evolucion: EvolucionPrediccion[];
}

@Injectable({
  providedIn: 'root'
})
export class SimuladorService {

  private baseUrl = `${environment.apiUrl}/api/general/predicciones`;

  constructor(private http: HttpClient) {}

  predecir(data: SimuladorRequest): Observable<SimuladorResponse> {
    return this.http.post<SimuladorResponse>(`${this.baseUrl}/ingreso`, data);
  }
}