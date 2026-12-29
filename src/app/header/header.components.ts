import { Component } from '@angular/core';
import { Cliente } from '../clientes/cliente';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  showDismissibleChip = true;
}