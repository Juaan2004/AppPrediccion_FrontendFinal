import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Historico, HistoricoService } from '../../../core/services/historico.service';

interface KpiHistorical {
  title: string;
  value: string;
  detail: string;
  icon: string;
  type: 'blue' | 'green' | 'orange' | 'red';
}

interface TrendRow {
  year: number;
  total: number;
}

interface MaterialRow {
  name: string;
  value: number;
}

interface RankingRow {
  district: string;
  total: number;
}

interface TableRow {
  district: string;
  year: number;
  total: number;
  recyclable: number;
  nonRecyclable: number;
  gpc: string;
}

@Component({
  selector: 'app-historical-module',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historical-module.component.html',
  styleUrls: ['./historical-module.component.scss']
})
export class HistoricalModuleComponent implements OnInit {

  selectedDistrict = 'Todos los distritos';
  selectedStartYear = 2019;

  districts: string[] = ['Todos los distritos'];
  years: number[] = [];

  allRows: Historico[] = [];
  appliedRows: Historico[] = [];

  loading = false;
  errorMessage = '';

  kpis: KpiHistorical[] = [];

  trendData: TrendRow[] = [];
  materialData: MaterialRow[] = [];
  rankingData: RankingRow[] = [];
  tableRows: TableRow[] = [];

  maxTrendValue = 1;
  maxRankingValue = 1;

  constructor(private historicoService: HistoricoService) {}

  ngOnInit(): void {
    this.cargarHistorico();
  }

  cargarHistorico(): void {
    this.loading = true;
    this.errorMessage = '';

    this.historicoService.getAll().subscribe({
      next: (data) => {
        this.allRows = data ?? [];

        this.cargarFiltrosDesdeBackend();
        this.generateAnalysis();

        this.loading = false;

        console.log('Histórico cargado desde backend:', this.allRows);
      },
      error: (error) => {
        console.error('Error cargando histórico:', error);
        this.errorMessage = 'No se pudo cargar la información histórica desde el backend.';
        this.loading = false;
      }
    });
  }

  cargarFiltrosDesdeBackend(): void {
    const distritosBackend = Array.from(
      new Set(this.allRows.map(row => row.nombreDistrito).filter(Boolean))
    ).sort();

    this.districts = ['Todos los distritos', ...distritosBackend];

    this.years = Array.from(
      new Set(this.allRows.map(row => Number(row.anio)).filter(Boolean))
    ).sort((a, b) => a - b);

    if (this.years.length > 0) {
      this.selectedStartYear = this.years[0];
    }
  }

  generateAnalysis(): void {
    let rows = [...this.allRows];

    rows = rows.filter(row => Number(row.anio) >= Number(this.selectedStartYear));

    if (this.selectedDistrict !== 'Todos los distritos') {
      rows = rows.filter(row => row.nombreDistrito === this.selectedDistrict);
    }

    this.appliedRows = rows;

    this.actualizarKpis();
    this.actualizarGraficoTendencia();
    this.actualizarComposicion();
    this.actualizarRanking();
    this.actualizarTabla();

    console.log('Análisis histórico generado:', {
      distrito: this.selectedDistrict,
      anioInicial: this.selectedStartYear,
      registros: this.appliedRows
    });
  }

  actualizarKpis(): void {
    const total = this.sumar(this.appliedRows, 'cantidadResiduos');
    const reciclables = this.sumar(this.appliedRows, 'cantidadResiduosReciclables');
    const noReciclables = this.sumar(this.appliedRows, 'cantidadResiduosNoReciclables');

    const gpcValores = this.appliedRows
      .map(row => row.gpc)
      .filter((value): value is number => value !== undefined && value !== null);

    const gpcPromedio = gpcValores.length > 0
      ? gpcValores.reduce((acc, value) => acc + Number(value), 0) / gpcValores.length
      : null;

    this.kpis = [
      {
        title: 'GPC promedio',
        value: gpcPromedio !== null ? gpcPromedio.toFixed(2) : 'N/D',
        detail: gpcPromedio !== null ? 'kg / hab. / día' : 'No devuelto por API',
        icon: '🌱',
        type: 'blue'
      },
      {
        title: 'Residuos totales',
        value: this.formatCompact(total),
        detail: 'toneladas registradas',
        icon: '🗑️',
        type: 'blue'
      },
      {
        title: 'Reciclables',
        value: this.formatCompact(reciclables),
        detail: 'toneladas valorizables',
        icon: '♻️',
        type: 'blue'
      },
      {
        title: 'No reciclables',
        value: this.formatCompact(noReciclables),
        detail: 'toneladas no valorizables',
        icon: '📦',
        type: 'blue'
      }
    ];
  }

  actualizarGraficoTendencia(): void {
    const agrupado = new Map<number, number>();

    for (const row of this.appliedRows) {
      const year = Number(row.anio);
      const total = Number(row.cantidadResiduos) || 0;

      agrupado.set(year, (agrupado.get(year) || 0) + total);
    }

    this.trendData = Array.from(agrupado.entries())
      .map(([year, total]) => ({
        year,
        total
      }))
      .sort((a, b) => a.year - b.year);

    this.maxTrendValue = Math.max(...this.trendData.map(item => item.total), 1);
  }

  actualizarComposicion(): void {
    const reciclables = this.sumar(this.appliedRows, 'cantidadResiduosReciclables');
    const noReciclables = this.sumar(this.appliedRows, 'cantidadResiduosNoReciclables');

    const total = reciclables + noReciclables;

    if (total === 0) {
      this.materialData = [];
      return;
    }

    this.materialData = [
      {
        name: 'Reciclables',
        value: Number(((reciclables / total) * 100).toFixed(1))
      },
      {
        name: 'No reciclables',
        value: Number(((noReciclables / total) * 100).toFixed(1))
      }
    ];
  }

  actualizarRanking(): void {
    const ultimoAnio = this.obtenerUltimoAnio();

    const rowsUltimoAnio = this.appliedRows.filter(row => Number(row.anio) === ultimoAnio);

    const agrupado = new Map<string, number>();

    for (const row of rowsUltimoAnio) {
      const distrito = row.nombreDistrito;
      const total = Number(row.cantidadResiduos) || 0;

      agrupado.set(distrito, (agrupado.get(distrito) || 0) + total);
    }

    this.rankingData = Array.from(agrupado.entries())
      .map(([district, total]) => ({
        district,
        total
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 6);

    this.maxRankingValue = Math.max(...this.rankingData.map(item => item.total), 1);
  }

  actualizarTabla(): void {
    this.tableRows = this.appliedRows
      .map(row => ({
        district: row.nombreDistrito,
        year: Number(row.anio),
        total: Number(row.cantidadResiduos) || 0,
        recyclable: Number(row.cantidadResiduosReciclables) || 0,
        nonRecyclable: Number(row.cantidadResiduosNoReciclables) || 0,
        gpc: row.gpc !== undefined && row.gpc !== null ? Number(row.gpc).toFixed(2) : 'N/D'
      }))
      .sort((a, b) => b.year - a.year || b.total - a.total)
      .slice(0, 20);
  }

  obtenerUltimoAnio(): number {
    if (this.appliedRows.length === 0) {
      return this.selectedStartYear;
    }

    return Math.max(...this.appliedRows.map(row => Number(row.anio)));
  }

  sumar(rows: Historico[], field: keyof Historico): number {
    return rows.reduce((acc, row) => acc + (Number(row[field]) || 0), 0);
  }

  get filteredTrendData(): TrendRow[] {
    return this.trendData;
  }

  get registrosVisibles(): number {
    return this.appliedRows.length;
  }

  get periodoTexto(): string {
    if (this.appliedRows.length === 0) {
      return `${this.selectedStartYear} - 2024`;
    }

    const maxYear = this.obtenerUltimoAnio();
    return `${this.selectedStartYear} - ${maxYear}`;
  }

  formatNumber(value: number): string {
    return Number(value || 0).toLocaleString('es-PE', {
      maximumFractionDigits: 0
    });
  }

  formatCompact(value: number): string {
    const number = Number(value || 0);

    if (number >= 1_000_000) {
      return `${(number / 1_000_000).toFixed(2)} M`;
    }

    if (number >= 1_000) {
      return `${(number / 1_000).toFixed(0)} K`;
    }

    return number.toLocaleString('es-PE', {
      maximumFractionDigits: 0
    });
  }
}