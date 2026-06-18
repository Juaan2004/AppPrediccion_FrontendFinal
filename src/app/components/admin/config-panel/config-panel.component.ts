import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-config-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './config-panel.component.html',
  styleUrls: ['./config-panel.component.scss']
})
export class ConfigPanelComponent {

  settings = {
    umbral: 120,
    modeloActivo: 'XGBoost'
  };

  guardar() {
    console.log('Configuración guardada:', this.settings);
  }
}