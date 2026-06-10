import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SimulatorFormComponent } from '../../components/simulator/simulator-form/simulator-form.component';
import { SimulatorResultsComponent } from '../../components/simulator/simulator-results/simulator-results.component';

@NgModule({
  declarations: [
    SimulatorFormComponent,
    SimulatorResultsComponent
  ],
  imports: [ CommonModule ],
  exports: [ SimulatorFormComponent, SimulatorResultsComponent ]
})
export class SimulatorModule {}