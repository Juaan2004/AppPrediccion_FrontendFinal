import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-material-trend-chart',
  standalone: true,
  imports: [CommonModule],
  template: `<pre>{{ data | json }}</pre>`
})
export class MaterialTrendChartComponent {
  @Input() data: any;
}