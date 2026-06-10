// src/app/components/vistas/vistas-frame1/vistas-frame1.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../../modules/shared/shared.module'; // ajusta la ruta si es necesario

@Component({
  selector: 'app-vistas-frame3',
  templateUrl: './vistas-frame3.component.html',
  styleUrls: ['./vistas-frame3.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, SharedModule]
})
export class VistasFrame3Component {}