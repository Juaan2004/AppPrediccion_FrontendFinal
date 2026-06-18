import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-waste-line-chart',
  standalone: true,
  imports: [CommonModule],
  template: `<div>Waste Line Chart placeholder</div>`
})
export class WasteLineChartComponent {
  @Input() data: any[] = []; // <- esto permite [data]="wasteData"
}