import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prediction-filter-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prediction-filter-panel.component.html',
  styleUrls: ['./prediction-filter-panel.component.scss']
})
export class PredictionFilterPanelComponent {
  // Puedes agregar filtros dummy si quieres, por ahora placeholder
}