import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-predictions-frame1',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './predictions-frame1.component.html',
  styleUrls: ['./predictions-frame1.component.scss']
})
export class PredictionsFrame1Component {
  kpis = [
    { title: 'Promedio Real', value: 175000 },
    { title: 'Promedio Predicho', value: 176000 },
    { title: 'Precisión Promedio', value: '97.3%' }
  ];

  districtData = [
    { district: 'Lima', value: 1000 },
    { district: 'Miraflores', value: 500 }
  ];
}