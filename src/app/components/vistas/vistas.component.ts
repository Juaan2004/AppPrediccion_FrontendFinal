import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VistasFrame1Component } from './vistas-frame1/vistas-frame1.component';
import { VistasFrame2Component } from './vistas-frame2/vistas-frame2.component';
import { VistasFrame3Component } from './vistas-frame3/vistas-frame3.component';
import { VistasFrame4Component } from './vistas-frame4/vistas-frame4.component';

@Component({
  selector: 'app-vistas',
  standalone: true,
  imports: [
    CommonModule,
    VistasFrame1Component,
    VistasFrame2Component,
    VistasFrame3Component,
    VistasFrame4Component
  ],
  templateUrl: './vistas.component.html',
  styleUrls: ['./vistas.component.scss']
})
export class VistasComponent { }