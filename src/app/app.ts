import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive], // <-- Agregados aquí
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Ya no necesitamos cargar la base de datos aquí, lo harán las pantallas
}