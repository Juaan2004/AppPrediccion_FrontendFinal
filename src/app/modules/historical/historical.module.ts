import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoricalModuleComponent } from '../../components/historical/historical-module/historical-module.component';

@NgModule({
  declarations: [ HistoricalModuleComponent ],
  imports: [ CommonModule ],
  exports: [ HistoricalModuleComponent ]
})
export class HistoricalModule {}