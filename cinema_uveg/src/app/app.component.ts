//Se importan los módulos necesarios de Angular para crear un componente y manejar la navegación entre rutas.
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

//Se define el componente principal de la aplicación con el decorador @Component
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})

//Clase AppComponent que representa el componente principal de la aplicación
export class AppComponent {}

