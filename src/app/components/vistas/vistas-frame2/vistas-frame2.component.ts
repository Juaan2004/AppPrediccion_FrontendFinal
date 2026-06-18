import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vistas-frame2',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vistas-frame2.component.html',
  styleUrls: ['./vistas-frame2.component.scss']
})
export class VistasFrame2Component {
  comparisonData = [
    { district: 'Lima', value: 1000 },
    { district: 'Miraflores', value: 500 }
  ];
}