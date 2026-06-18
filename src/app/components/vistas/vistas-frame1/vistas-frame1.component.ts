import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

import {
  PrediccionVista,
  VistaDetalle,
  VistaRequest,
  VistaService
} from '../../../core/services/vista.service';

import { HistoricoService } from '../../../core/services/historico.service';

interface SavedVista {
  id: number;
  name: string;
  year: number;
  districts: string[];
  comparisonType: string;
  createdAt: string;
  status: 'Activa' | 'Inactiva';
}

interface DistritoOption {
  id: number;
  nombre: string;
}

@Component({
  selector: 'app-vistas-frame1',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vistas-frame1.component.html',
  styleUrls: ['./vistas-frame1.component.scss']
})
export class VistasFrame1Component implements OnInit {

  currentView: 'home' | 'create' | 'detail' = 'home';

  vistaName = '';
  selectedYear = 2024;
  selectedDistricts: string[] = [];

  errorMessage = '';
  detalleError = '';

  loading = false;
  loadingVistas = false;
  loadingDetalle = false;

  years: number[] = [2023, 2024];

  districts: string[] = [];
  districtOptions: DistritoOption[] = [];

  savedVistas: SavedVista[] = [];

  selectedVista: SavedVista | null = null;
  selectedVistaDetalle: VistaDetalle | null = null;

  constructor(
    private vistaService: VistaService,
    private historicoService: HistoricoService
  ) {}

  ngOnInit(): void {
    this.cargarDistritosDesdeBackend();
    this.cargarVistasDesdeBackend();
  }

  cargarDistritosDesdeBackend(): void {
    this.historicoService.getAll().subscribe({
      next: (data) => {
        const mapa = new Map<number, string>();

        for (const item of data) {
          if (item.idDistrito && item.nombreDistrito) {
            mapa.set(Number(item.idDistrito), item.nombreDistrito);
          }
        }

        this.districtOptions = Array.from(mapa.entries())
          .map(([id, nombre]) => ({ id, nombre }))
          .sort((a, b) => a.nombre.localeCompare(b.nombre));

        this.districts = this.districtOptions.map(item => item.nombre);

        console.log('Distritos cargados para Vistas:', this.districtOptions);
      },
      error: (error) => {
        console.error('Error cargando distritos:', error);
        this.errorMessage = 'No se pudieron cargar los distritos desde el backend.';
      }
    });
  }

  cargarVistasDesdeBackend(): void {
    this.loadingVistas = true;
    this.errorMessage = '';

    this.vistaService.listarVistas().subscribe({
      next: (vistas) => {
        console.log('Vistas listadas desde backend:', vistas);

        if (!vistas || vistas.length === 0) {
          this.savedVistas = [];
          this.loadingVistas = false;
          return;
        }

        const detalleRequests = vistas.map(vista =>
          this.vistaService.detallesVista(vista.id).pipe(
            catchError(error => {
              console.error('Error cargando detalle de vista:', vista.id, error);
              return of(null);
            })
          )
        );

        forkJoin(detalleRequests).subscribe({
          next: (detalles) => {
            this.savedVistas = detalles
              .filter((detalle): detalle is VistaDetalle => detalle !== null)
              .map(detalle => this.mapearVistaDetalle(detalle))
              .sort((a, b) => b.id - a.id);

            this.loadingVistas = false;

            console.log('Detalles de vistas cargados:', this.savedVistas);
          },
          error: (error) => {
            console.error('Error cargando detalles de vistas:', error);
            this.loadingVistas = false;
            this.errorMessage = 'No se pudieron cargar los detalles de las vistas.';
          }
        });
      },
      error: (error) => {
        console.error('Error listando vistas:', error);
        this.loadingVistas = false;

        if (error.status === 401) {
          this.errorMessage = 'Tu sesión expiró. Vuelve a iniciar sesión.';
        } else if (error.status === 403) {
          this.errorMessage = 'Tu usuario no tiene permiso para listar vistas.';
        } else {
          this.errorMessage = 'No se pudieron listar las vistas desde el backend.';
        }
      }
    });
  }

  mapearVistaDetalle(detalle: VistaDetalle): SavedVista {
    return {
      id: detalle.id,
      name: detalle.nombreVista,
      year: detalle.anioInicio ?? this.obtenerAnioDesdeRegistros(detalle),
      districts: detalle.distritos ?? [],
      comparisonType: this.formatearTipoVista(detalle.tipoVista),
      createdAt: this.formatearFecha(detalle.fechaCreacion),
      status: 'Activa'
    };
  }

  obtenerAnioDesdeRegistros(detalle: VistaDetalle): number {
    const registros = detalle.predicciones ?? detalle.historicos ?? [];

    if (registros.length === 0) {
      return 2024;
    }

    return Math.max(...registros.map(item => Number(item.anio)));
  }

  formatearTipoVista(tipo: string): string {
    switch (tipo) {
      case 'real_vs_predicha':
        return 'Histórico vs Predicho';
      case 'info_historica':
        return 'Información histórica';
      case 'predicciones_por_usuario':
        return 'Predicciones por usuario';
      default:
        return tipo;
    }
  }

  formatearFecha(fecha: string): string {
    if (!fecha) {
      return '-';
    }

    const date = new Date(fecha);

    if (isNaN(date.getTime())) {
      return fecha;
    }

    return date.toLocaleDateString('es-PE');
  }

  goToCreate(): void {
    this.currentView = 'create';
    this.errorMessage = '';
    this.detalleError = '';
  }

  goToHome(): void {
    this.currentView = 'home';
    this.errorMessage = '';
    this.detalleError = '';
    this.selectedVista = null;
    this.selectedVistaDetalle = null;
  }

  toggleDistrict(district: string): void {
    const exists = this.selectedDistricts.includes(district);

    if (exists) {
      this.selectedDistricts = this.selectedDistricts.filter(d => d !== district);
    } else {
      this.selectedDistricts = [...this.selectedDistricts, district];
    }

    if (this.selectedDistricts.length > 0) {
      this.errorMessage = '';
    }
  }

  removeDistrict(district: string): void {
    this.selectedDistricts = this.selectedDistricts.filter(d => d !== district);
  }

  createVista(): void {
    if (!this.vistaName.trim()) {
      this.errorMessage = 'Ingresa un nombre para la vista.';
      return;
    }

    if (this.selectedDistricts.length === 0) {
      this.errorMessage = 'Selecciona al menos un distrito.';
      return;
    }

    const distritosId = this.selectedDistricts
      .map(nombre => this.obtenerIdDistrito(nombre))
      .filter((id): id is number => id !== null);

    if (distritosId.length === 0) {
      this.errorMessage = 'No se pudieron obtener los IDs de los distritos seleccionados.';
      return;
    }

    const request: VistaRequest = {
      nombreVista: this.vistaName.trim(),
      tipoVista: 'real_vs_predicha',
      distritosId,
      anioInicio: this.selectedYear
    };

    this.loading = true;
    this.errorMessage = '';

    console.log('Creando vista con request:', request);

    this.vistaService.crearVista(request).subscribe({
      next: (response) => {
        console.log('Vista creada desde backend:', response);

        const nuevaVista = this.mapearVistaDetalle(response);

        this.savedVistas = [nuevaVista, ...this.savedVistas];

        this.vistaName = '';
        this.selectedYear = 2024;
        this.selectedDistricts = [];
        this.errorMessage = '';
        this.loading = false;
        this.currentView = 'home';
      },
      error: (error) => {
        console.error('Error creando vista:', error);

        this.loading = false;

        if (error.status === 401) {
          this.errorMessage = 'Tu sesión expiró o el token no está siendo enviado.';
        } else if (error.status === 403) {
          this.errorMessage = 'Tu usuario no tiene permiso para crear vistas.';
        } else {
          this.errorMessage = 'No se pudo crear la vista. Revisa el backend o los permisos del usuario.';
        }
      }
    });
  }

  obtenerIdDistrito(nombre: string): number | null {
    const distrito = this.districtOptions.find(item => item.nombre === nombre);
    return distrito ? distrito.id : null;
  }

  verVista(vista: SavedVista): void {
    this.selectedVista = vista;
    this.selectedVistaDetalle = null;
    this.loadingDetalle = true;
    this.detalleError = '';
    this.currentView = 'detail';

    this.vistaService.detallesVista(vista.id).subscribe({
      next: (detalle) => {
        console.log('Detalle de vista desde backend:', detalle);

        this.selectedVistaDetalle = detalle;
        this.loadingDetalle = false;
      },
      error: (error) => {
        console.error('Error obteniendo detalle de vista:', error);

        this.loadingDetalle = false;

        if (error.status === 401) {
          this.detalleError = 'Tu sesión expiró. Vuelve a iniciar sesión.';
        } else if (error.status === 403) {
          this.detalleError = 'Tu usuario no tiene permiso para ver esta vista.';
        } else {
          this.detalleError = 'No se pudo cargar el detalle de la vista.';
        }
      }
    });
  }

  volverAListado(): void {
    this.currentView = 'home';
    this.selectedVista = null;
    this.selectedVistaDetalle = null;
    this.detalleError = '';
  }

  toggleStatus(vista: SavedVista): void {
    vista.status = vista.status === 'Activa' ? 'Inactiva' : 'Activa';
  }

  deleteVista(vista: SavedVista): void {
    const confirmar = confirm(`¿Deseas eliminar la vista "${vista.name}"?`);

    if (!confirmar) {
      return;
    }

    this.vistaService.eliminarVista(vista.id).subscribe({
      next: () => {
        this.savedVistas = this.savedVistas.filter(item => item.id !== vista.id);
      },
      error: (error) => {
        console.error('Error eliminando vista:', error);
        this.errorMessage = 'No se pudo eliminar la vista.';
      }
    });
  }

  get detalleRegistros(): PrediccionVista[] {
    if (!this.selectedVistaDetalle) {
      return [];
    }

    return this.selectedVistaDetalle.predicciones
      ?? this.selectedVistaDetalle.historicos
      ?? [];
  }

  get totalRealDetalle(): number {
    return this.detalleRegistros.reduce(
      (acc, item) => acc + (Number(item.cantidadResiduosReal) || 0),
      0
    );
  }

  get totalPredichoDetalle(): number {
    return this.detalleRegistros.reduce(
      (acc, item) => acc + (Number(item.cantidadResiduosPred) || 0),
      0
    );
  }

  get errorPromedioDetalle(): number {
    const errores = this.detalleRegistros
      .map(item => Number(item.errorAbsoluto))
      .filter(value => !isNaN(value));

    if (errores.length === 0) {
      return 0;
    }

    return errores.reduce((acc, value) => acc + value, 0) / errores.length;
  }

  get maxDetalleValue(): number {
    const valores = this.detalleRegistros.flatMap(item => [
      Number(item.cantidadResiduosReal) || 0,
      Number(item.cantidadResiduosPred) || 0
    ]);

    return Math.max(...valores, 1);
  }

  formatNumber(value: number | null): string {
    if (value === null || value === undefined || isNaN(Number(value))) {
      return 'N/D';
    }

    return Number(value).toLocaleString('es-PE', {
      maximumFractionDigits: 2
    });
  }

  formatCompact(value: number | null): string {
    if (value === null || value === undefined || isNaN(Number(value))) {
      return 'N/D';
    }

    const number = Number(value);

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