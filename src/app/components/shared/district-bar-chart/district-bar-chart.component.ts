import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-district-bar-chart',
  standalone: true,
  imports: [CommonModule],
  template: `<div>District Bar Chart placeholder</div>`
})
export class DistrictBarChartComponent {
  @Input() data: any[] = []; // <- esto permite [data]="districtData"
}