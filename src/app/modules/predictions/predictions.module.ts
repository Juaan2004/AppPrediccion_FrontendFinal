import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PredictionPanelComponent } from '../../components/predictions/prediction-panel/prediction-panel.component';
import { KpiCardComponent } from '../../components/shared/kpi-card/kpi-card.component';
import { WasteLineChartComponent } from '../../components/shared/waste-line-chart/waste-line-chart.component';
import { FilterPanelComponent } from '../../components/shared/filter-panel/filter-panel.component';

@NgModule({
  declarations: [
    PredictionPanelComponent,
    KpiCardComponent,
    WasteLineChartComponent,
    FilterPanelComponent
  ],
  imports: [ CommonModule ],
  exports: [ PredictionPanelComponent ]
})
export class PredictionsModule {}