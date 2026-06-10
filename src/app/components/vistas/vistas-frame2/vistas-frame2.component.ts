// src/app/components/vistas/vistas-frame1/vistas-frame1.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../../modules/shared/shared.module'; // ajusta la ruta si es necesario

@Component({
  selector: 'app-vistas-frame2',
  templateUrl: './vistas-frame2.component.html',
  styleUrls: ['./vistas-frame2.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule, SharedModule]
})
export class VistasFrame2Component {}