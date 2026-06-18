import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Prediccion } from '../models/prediccion';

@Injectable({
  providedIn: 'root'
})
export class PrediccionService {

  private baseUrl = `${environment.apiUrl}/api/general`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Prediccion[]> {
    return this.http.get<Prediccion[]>(`${this.baseUrl}/ListadoPrediccionesXGBoost`);
  }

  getByYear(anio: number): Observable<Prediccion[]> {
    return this.http.get<Prediccion[]>(`${this.baseUrl}/ListarPrediccionesXGBoostPorAnio/${anio}`);
  }

  getByDistrict(distrito: string): Observable<Prediccion[]> {
    return this.http.get<Prediccion[]>(`${this.baseUrl}/ListarPrediccionesXGBoostPorDistrito/${distrito}`);
  }
}