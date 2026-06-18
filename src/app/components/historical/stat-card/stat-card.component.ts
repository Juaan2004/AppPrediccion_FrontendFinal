import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  template: `<div>{{ title }}: {{ value }}</div>`
})
export class StatCardComponent {
  @Input() title: string = '';
  @Input() value: any;
}