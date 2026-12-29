import { Injectable } from '@angular/core';
import { Cliente } from './cliente';
import { clientes as CLIENTES } from './clientes.json';

@Injectable()
export class ClienteService {
  constructor() {}
  getClientes(): Cliente[] {
    return CLIENTES;
  }
}
