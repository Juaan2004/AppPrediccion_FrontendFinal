import { Routes } from '@angular/router';

import { LoginComponent } from './components/auth/login/login.component';

import { PredictionPanelComponent } from './components/predictions/prediction-panel/prediction-panel.component';
import { VistasFrame1Component } from './components/vistas/vistas-frame1/vistas-frame1.component';
import { SimulatorFormComponent } from './components/simulator/simulator-form/simulator-form.component';
import { AdminPanelComponent } from './components/admin/admin-panel/admin-panel.component';
import { HistoricalModuleComponent } from './components/historical/historical-module/historical-module.component';

export const routes: Routes = [

  // 🔐 LOGIN COMO PRIMERA PANTALLA
  { path: 'login', component: LoginComponent },

  // 🔁 ROOT REDIRECT A LOGIN (IMPORTANTE)
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // 📊 MÓDULOS PROTEGIDOS
  { path: 'predictions', component: PredictionPanelComponent },
  { path: 'vistas', component: VistasFrame1Component },
  { path: 'simulator', component: SimulatorFormComponent },
  { path: 'admin', component: AdminPanelComponent },
  { path: 'historical', component: HistoricalModuleComponent },

  // ❌ FALLBACK
  { path: '**', redirectTo: 'login' }
];