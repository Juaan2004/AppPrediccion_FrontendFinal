import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-predictions-frame2',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './predictions-frame2.component.html',
  styleUrls: ['./predictions-frame2.component.scss']
})
export class PredictionsFrame2Component {
  wasteData = [
    { year: 2023, value: 10000 },
    { year: 2024, value: 12000 }
  ];
}