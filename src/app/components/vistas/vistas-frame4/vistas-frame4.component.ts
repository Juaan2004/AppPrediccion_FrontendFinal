import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vistas-frame4',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vistas-frame4.component.html',
  styleUrls: ['./vistas-frame4.component.scss']
})
export class VistasFrame4Component {
  futureData = [
    { year: 2023, value: 1200 },
    { year: 2024, value: 1350 }
  ];
}