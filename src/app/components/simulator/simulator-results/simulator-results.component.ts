import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-simulator-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './simulator-results.component.html',
  styleUrls: ['./simulator-results.component.scss']
})
export class SimulatorResultsComponent {
  kpis = [
    { title: 'Residuos estimados', value: 10000 },
    { title: 'Residuos reciclables', value: 4500 }
  ];

  wasteData = [
    { year: 2023, value: 10000 },
    { year: 2024, value: 12000 }
  ];
}