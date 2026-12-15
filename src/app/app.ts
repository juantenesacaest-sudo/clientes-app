import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Mi primera aplicacion en Angular';
  curso: string = 'M3A';
  profesor: string = 'Carmen Tacuri';
}
