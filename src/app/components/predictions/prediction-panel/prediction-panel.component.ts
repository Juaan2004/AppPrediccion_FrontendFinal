import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PrediccionService } from '../../../core/services/prediccion.service';
import { Prediccion } from '../../../core/models/prediccion';

interface KpiCard {
  title: string;
  value: string;
  detail: string;
  icon: string;
}

interface PredictionRow {
  distrito: string;
  anio: number;
  real: string;
  predicho: string;
  confianza: string;
}

interface ChartItem {
  year?: string;
  label?: string;
  value: number;
}

@Component({
  selector: 'app-prediction-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prediction-panel.component.html',
  styleUrls: ['./prediction-panel.component.scss']
})
export class PredictionPanelComponent implements OnInit {

  selectedDistrict = 'Todos los distritos';
  selectedYear = 2024;

  districts: string[] = ['Todos los distritos'];
  years: number[] = [2023, 2024];

  predicciones: Prediccion[] = [];

  kpis: KpiCard[] = [];
  trendData: ChartItem[] = [];
  comparisonData: ChartItem[] = [];
  tableRows: PredictionRow[] = [];

  loading = false;
  errorMessage = '';

  constructor(private prediccionService: PrediccionService) {}

  ngOnInit(): void {
    this.cargarPredicciones();
  }

  cargarPredicciones(): void {
    this.loading = true;
    this.errorMessage = '';

    this.prediccionService.getAll().subscribe({
      next: (data) => {
        this.predicciones = data;

        this.years = [...new Set(data.map(p => p.anio))].sort((a, b) => a - b);

        const distritos = [...new Set(data.map(p => this.formatearDistrito(p.nombreDistrito)))]
          .sort((a, b) => a.localeCompare(b));

        this.districts = ['Todos los distritos', ...distritos];

        if (this.years.length > 0) {
          this.selectedYear = this.years[this.years.length - 1];
        }

        this.actualizarVista();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar predicciones:', error);
        this.errorMessage = 'No se pudieron cargar las predicciones desde el backend.';
        this.loading = false;
      }
    });
  }

  generatePrediction(): void {
    this.actualizarVista();
  }

  actualizarVista(): void {
    const year = Number(this.selectedYear);

    let dataFiltrada = this.predicciones.filter(p => p.anio === year);

    if (this.selectedDistrict !== 'Todos los distritos') {
      dataFiltrada = dataFiltrada.filter(
        p => this.formatearDistrito(p.nombreDistrito) === this.selectedDistrict
      );
    }

    this.generarKpis(dataFiltrada, year);
    this.generarComparacion(dataFiltrada);
    this.generarTendencia();
    this.generarTabla(dataFiltrada);
  }

  generarKpis(data: Prediccion[], year: number): void {
    const totalReal = data.reduce((sum, p) => sum + p.cantidadResiduosReal, 0);
    const totalPredicho = data.reduce((sum, p) => sum + p.cantidadResiduosPred, 0);

    const promedioGpc = data.length > 0
      ? data.reduce((sum, p) => sum + p.gpc, 0) / data.length
      : 0;

    const mayorGenerador = data.length > 0
      ? [...data].sort((a, b) => b.cantidadResiduosPred - a.cantidadResiduosPred)[0]
      : null;

    const confianzaPromedio = data.length > 0
      ? data.reduce((sum, p) => sum + this.calcularConfianza(p), 0) / data.length
      : 0;

    this.kpis = [
      {
        title: 'Residuos reales',
        value: `${this.formatearNumero(totalReal)} t`,
        detail: `Dato real registrado en ${year}`,
        icon: '🗑️'
      },
      {
        title: 'Residuos predichos',
        value: `${this.formatearNumero(totalPredicho)} t`,
        detail: `Predicción generada por XGBoost en ${year}`,
        icon: '📈'
      },
      {
        title: 'Mayor generador',
        value: mayorGenerador ? this.formatearDistrito(mayorGenerador.nombreDistrito) : '-',
        detail: 'Distrito con mayor volumen predicho',
        icon: '🏙️'
      },
      {
        title: 'Confianza promedio',
        value: `${confianzaPromedio.toFixed(1)}%`,
        detail: 'Estimación basada en el error absoluto',
        icon: '🧠'
      }
    ];
  }

  generarComparacion(data: Prediccion[]): void {
    const totalReal = data.reduce((sum, p) => sum + p.cantidadResiduosReal, 0);
    const totalPredicho = data.reduce((sum, p) => sum + p.cantidadResiduosPred, 0);

    const max = Math.max(totalReal, totalPredicho);

    this.comparisonData = [
      {
        label: 'Real',
        value: this.calcularPorcentajeBarra(totalReal, max)
      },
      {
        label: 'Predicho',
        value: this.calcularPorcentajeBarra(totalPredicho, max)
      }
    ];
  }

  generarTendencia(): void {
    let data = this.predicciones;

    if (this.selectedDistrict !== 'Todos los distritos') {
      data = data.filter(
        p => this.formatearDistrito(p.nombreDistrito) === this.selectedDistrict
      );
    }

    const anios = [...new Set(data.map(p => p.anio))].sort((a, b) => a - b);

    const totalesPorAnio = anios.map(anio => {
      const total = data
        .filter(p => p.anio === anio)
        .reduce((sum, p) => sum + p.cantidadResiduosPred, 0);

      return {
        anio,
        total
      };
    });

    const max = Math.max(...totalesPorAnio.map(item => item.total), 1);

    this.trendData = totalesPorAnio.map(item => ({
      year: item.anio.toString(),
      value: this.calcularPorcentajeBarra(item.total, max)
    }));
  }

  generarTabla(data: Prediccion[]): void {
    this.tableRows = data
      .sort((a, b) => b.cantidadResiduosPred - a.cantidadResiduosPred)
      .map(p => ({
        distrito: this.formatearDistrito(p.nombreDistrito),
        anio: p.anio,
        real: `${this.formatearNumero(p.cantidadResiduosReal)} t`,
        predicho: `${this.formatearNumero(p.cantidadResiduosPred)} t`,
        confianza: `${this.calcularConfianza(p).toFixed(1)}%`
      }));
  }

  calcularConfianza(prediccion: Prediccion): number {
    if (!prediccion.cantidadResiduosReal || prediccion.cantidadResiduosReal === 0) {
      return 0;
    }

    const errorPorcentual = Math.abs(prediccion.diferencia / prediccion.cantidadResiduosReal) * 100;
    const confianza = 100 - errorPorcentual;

    return Math.max(0, Math.min(100, confianza));
  }

  calcularPorcentajeBarra(valor: number, max: number): number {
    if (!max || max === 0) {
      return 0;
    }

    return Math.max(8, Math.min(100, (valor / max) * 100));
  }

  formatearNumero(valor: number): string {
    return Math.round(valor).toLocaleString('es-PE');
  }

  formatearDistrito(nombre: string): string {
    return nombre
      .toLowerCase()
      .split(' ')
      .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1))
      .join(' ');
  }
}