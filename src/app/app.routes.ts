import { Routes } from '@angular/router';
import { PredictionPanelComponent } from './components/predictions/prediction-panel/prediction-panel.component';
import { SimulatorFormComponent } from './components/simulator/simulator-form/simulator-form.component';
import { AdminPanelComponent } from './components/admin/admin-panel/admin-panel.component';
import { HistoricalModuleComponent } from './components/historical/historical-module/historical-module.component';

import { VistasFrame1Component } from './components/vistas/vistas-frame1/vistas-frame1.component';
import { VistasFrame2Component } from './components/vistas/vistas-frame2/vistas-frame2.component';
// Agrega frame3 y frame4 solo si realmente los necesitas
// import { VistasFrame3Component } from './components/vistas/vistas-frame3/vistas-frame3.component';
// import { VistasFrame4Component } from './components/vistas/vistas-frame4/vistas-frame4.component';

export const routes: Routes = [
  { path: '', redirectTo: 'predictions', pathMatch: 'full' },
  { path: 'predictions', component: PredictionPanelComponent },
  { path: 'simulator', component: SimulatorFormComponent },
  { path: 'admin', component: AdminPanelComponent },
  { path: 'historical', component: HistoricalModuleComponent },

  { path: 'vistas/frame1', component: VistasFrame1Component },
  { path: 'vistas/frame2', component: VistasFrame2Component },
  // { path: 'vistas/frame3', component: VistasFrame3Component },
  // { path: 'vistas/frame4', component: VistasFrame4Component },
];