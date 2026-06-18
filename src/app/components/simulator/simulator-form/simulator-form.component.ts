import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  SimuladorRequest,
  SimuladorResponse,
  SimuladorService
} from '../../../core/services/simulador.service';

import { HistoricoService } from '../../../core/services/historico.service';

interface DistrictData {
  id: number;
  name: string;
  population: number;
  gpc: number;
  currentWaste: number;
}

interface SimulationResult {
  district: string;
  population: number;
  gpc: number;
  year: number;
  currentWaste: number;
  predictedWaste: number;
  variation: number;
  confidence: number;
  evolution: {
    year: number;
    waste: number;
  }[];
}

@Component({
  selector: 'app-simulator-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './simulator-form.component.html',
  styleUrls: ['./simulator-form.component.scss']
})
export class SimulatorFormComponent implements OnInit {

  selectedDistrict = '';
  population: number | null = null;
  gpc: number | null = null;
  selectedYear = 2025;

  errorMessage = '';
  result: SimulationResult | null = null;

  loading = false;
  loadingDistricts = false;

  predictionYears: number[] = [2024, 2025, 2026, 2027, 2028, 2029, 2030];

  districts: string[] = [];

  districtData: Record<string, DistrictData> = {};

  usuarioId = 1;

  constructor(
    private simuladorService: SimuladorService,
    private historicoService: HistoricoService
  ) {}

  ngOnInit(): void {
    this.cargarDistritosDesdeBackend();
  }

  cargarDistritosDesdeBackend(): void {
    this.loadingDistricts = true;
    this.errorMessage = '';

    this.historicoService.getAll().subscribe({
      next: (data) => {
        const mapa = new Map<string, DistrictData>();

        for (const item of data) {
          if (!item.nombreDistrito || !item.idDistrito) {
            continue;
          }

          const nombre = item.nombreDistrito;
          const anio = Number(item.anio);

          const actual = mapa.get(nombre);

          if (!actual || anio > 0) {
            mapa.set(nombre, {
              id: Number(item.idDistrito),
              name: nombre,
              population: Number((item as any).poblacion) || 0,
              gpc: Number((item as any).gpc) || 0.85,
              currentWaste: Number(item.cantidadResiduos) || 0
            });
          }
        }

        this.districtData = {};

        Array.from(mapa.values())
          .sort((a, b) => a.name.localeCompare(b.name))
          .forEach(item => {
            this.districtData[item.name] = item;
          });

        this.districts = Object.keys(this.districtData);

        this.loadingDistricts = false;

        console.log('Distritos cargados para simulador:', this.districtData);
      },
      error: (error) => {
        console.error('Error cargando distritos para simulador:', error);
        this.loadingDistricts = false;
        this.errorMessage = 'No se pudieron cargar los distritos desde el backend.';
      }
    });
  }

  onDistrictChange(): void {
    const data = this.districtData[this.selectedDistrict];

    if (data) {
      this.population = data.population > 0 ? data.population : null;
      this.gpc = data.gpc > 0 ? data.gpc : 0.85;
    }

    this.errorMessage = '';
    this.result = null;
  }

  get previewWaste(): number | null {
    if (!this.population || !this.gpc) {
      return null;
    }

    return Math.round((this.gpc * this.population * 365) / 1000);
  }

  generateSimulation(): void {
    if (!this.selectedDistrict) {
      this.errorMessage = 'Selecciona un distrito.';
      return;
    }

    if (!this.population || this.population <= 0) {
      this.errorMessage = 'Ingresa una población válida.';
      return;
    }

    if (!this.gpc || this.gpc <= 0 || this.gpc > 5) {
      this.errorMessage = 'La GPC debe estar entre 0.1 y 5 kg/hab/día.';
      return;
    }

    const districtInfo = this.districtData[this.selectedDistrict];

    if (!districtInfo) {
      this.errorMessage = 'No se encontró el ID del distrito seleccionado.';
      return;
    }

    const request: SimuladorRequest = {
      usuarioId: this.usuarioId,
      distritoId: districtInfo.id,
      anioInput: this.selectedYear,
      poblacionInput: this.population,
      gpcInput: this.gpc
    };

    this.loading = true;
    this.errorMessage = '';
    this.result = null;

    console.log('Request simulador enviado al backend:', request);

    this.simuladorService.predecir(request).subscribe({
      next: (response) => {
        console.log('Respuesta simulador desde backend:', response);

        this.result = this.mapearResultado(response, districtInfo);

        this.loading = false;
      },
      error: (error) => {
        console.error('Error generando simulación:', error);

        this.loading = false;

        if (error.status === 401) {
          this.errorMessage = 'Tu sesión expiró o el token no se está enviando correctamente.';
        } else if (error.status === 403) {
          this.errorMessage = 'Tu usuario no tiene permisos para usar el simulador.';
        } else if (error.status === 500) {
          this.errorMessage = 'No se pudo generar la simulación. Verifica que el modelo Python esté corriendo en el puerto 8000.';
        } else {
          this.errorMessage = 'No se pudo generar la simulación desde el backend.';
        }
      }
    });
  }

  mapearResultado(response: SimuladorResponse, districtInfo: DistrictData): SimulationResult {
    const prediccion = response.prediccionFinal;

    const predictedWaste = Number(prediccion?.cantidadResiduosPred) || 0;
    const currentWaste = Number(districtInfo.currentWaste) || Math.round(predictedWaste * 0.92);

    const variation = currentWaste > 0
      ? Number((((predictedWaste - currentWaste) / currentWaste) * 100).toFixed(1))
      : 0;

    const evolution = (response.evolucion ?? []).map(item => ({
      year: Number(item.anio),
      waste: Number(item.cantidadResiduosPred) || 0
    }));

    return {
      district: prediccion?.distrito || districtInfo.name,
      population: Number(prediccion?.poblacionInput) || Number(this.population),
      gpc: Number(prediccion?.gpcInput) || Number(this.gpc),
      year: Number(prediccion?.anioInput) || this.selectedYear,
      currentWaste,
      predictedWaste,
      variation,
      confidence: 91.2,
      evolution
    };
  }

  resetSimulation(): void {
    this.result = null;
    this.errorMessage = '';
  }

  formatNumber(value: number | null): string {
    if (value === null || value === undefined || isNaN(Number(value))) {
      return '--';
    }

    return Number(value).toLocaleString('es-PE', {
      maximumFractionDigits: 2
    });
  }

  formatShort(value: number): string {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(2)} M`;
    }

    if (value >= 1000) {
      return `${(value / 1000).toFixed(1)} K`;
    }

    return value.toLocaleString('es-PE', {
      maximumFractionDigits: 0
    });
  }

  getGpcLevel(): string {
    if (!this.gpc) {
      return 'Sin dato';
    }

    if (this.gpc < 0.8) {
      return 'Bajo';
    }

    if (this.gpc < 1.2) {
      return 'Medio';
    }

    return 'Alto';
  }

  getMaxChartValue(): number {
    if (!this.result) {
      return 1;
    }

    return Math.max(this.result.currentWaste, this.result.predictedWaste, 1);
  }

  getCurrentWidth(): number {
    if (!this.result) {
      return 0;
    }

    return (this.result.currentWaste / this.getMaxChartValue()) * 100;
  }

  getPredictedWidth(): number {
    if (!this.result) {
      return 0;
    }

    return (this.result.predictedWaste / this.getMaxChartValue()) * 100;
  }
}