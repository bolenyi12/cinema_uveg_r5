//se importan los módulos necesarios para la configuración de la aplicación
import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

//se exporta la configuración de la aplicación, 
//incluyendo los proveedores necesarios para el cambio de detección sin zona,
//el enrutamiento y el cliente HTTP
export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(),
  ],
};
