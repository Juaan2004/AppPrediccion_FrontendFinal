import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vistas-frame3',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vistas-frame3.component.html',
  styleUrls: ['./vistas-frame3.component.scss']
})
export class VistasFrame3Component {
  materialData = [
    { material: 'Plástico', value: 300 },
    { material: 'Vidrio', value: 200 },
    { material: 'Cartón', value: 150 }
  ];
}