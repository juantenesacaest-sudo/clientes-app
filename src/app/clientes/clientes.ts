import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { Cliente } from './cliente';
import { ClienteService } from './cliente.service';

@Component({
  selector: 'app-clientes',
  standalone: false,
  templateUrl: './clientes.html',
})
export class Clientes implements OnInit {

  clientes = signal<Cliente[]>([]);

  constructor(
    private clienteService: ClienteService,
    @Inject(PLATFORM_ID) private platformId: object,
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.cargarClientes();
    }
  }

  cargarClientes(): void {
    this.clienteService.getClientes().subscribe({
      next: clientes => this.clientes.set(clientes),
      error: (error: unknown) => console.error('Error al cargar clientes desde Spring:', error),
    });
  }
}
