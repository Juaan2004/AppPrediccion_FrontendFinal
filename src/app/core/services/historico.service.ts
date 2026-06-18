import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Historico {
  id: number;
  anio: number;
  idDistrito: number;
  nombreDistrito: string;
  cantidadResiduos: number;
  cantidadResiduosReciclables: number;
  cantidadResiduosNoReciclables: number;
  gpc?: number;
}

@Injectable({
  providedIn: 'root'
})
export class HistoricoService {

  private baseUrl = `${environment.apiUrl}/api/general`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Historico[]> {
    return this.http.get<Historico[]>(`${this.baseUrl}/ListadoInfoHistorica`);
  }

  getByYear(anio: number): Observable<Historico[]> {
    return this.http.get<Historico[]>(`${this.baseUrl}/ListarInfoHistoricaPorAnio/${anio}`);
  }

  getByDistrict(distrito: string): Observable<Historico[]> {
    return this.http.get<Historico[]>(
      `${this.baseUrl}/ListarInfoHistoricaPorDistrito/${encodeURIComponent(distrito)}`
    );
  }

  getTop5(anio: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/ListarTop5InfoHistoricaPorAnio/${anio}`);
  }
}