import { Component } from '@angular/core';

@Component({
  selector: 'app-directiva',
  standalone: false,
  styleUrl: './directiva.css',
  templateUrl: './directiva.html',
})
export class Directiva {

  listaCurso: string[] = ['TypeScript', 'JavaScript', 'Java SE', 'C#', 'PHP'];
  listatemasTS: string[] = ['Variables', 'Tipos de datos', 'Funciones'];
  listatemasJS: string[] = ['Objetos', 'Arreglos', 'Funciones'];
  listatemasC: string[] = ['Clases', 'Herencia', 'Polimorfismo'];
  habilitar: boolean = true;
  constructor() {}
  setHabilitar(): void {
    this.habilitar = (this.habilitar==true)?false:true;
  }
}
