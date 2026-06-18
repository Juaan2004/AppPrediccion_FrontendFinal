import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-table.component.html',
  styleUrls: ['./user-table.component.scss']
})
export class UserTableComponent {

  users = [
    { id: 1, nombre: 'Admin', correo: 'admin@eco.com', rol: 'ADMIN' },
    { id: 2, nombre: 'Usuario', correo: 'user@eco.com', rol: 'USER' }
  ];
}