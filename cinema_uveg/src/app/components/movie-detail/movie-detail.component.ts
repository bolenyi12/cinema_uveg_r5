//se importan los módulos necesarios de Angular y otros servicios
import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';

//se define el componente MovieDetailComponent con el decorador @Component
@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './movie-detail.component.html',
  styleUrl: './movie-detail.component.css',
})

//Clase MovieDetailComponent que implementa la interfaz OnInit
export class MovieDetailComponent implements OnInit {
  //inyección de dependencias para ActivatedRoute y MovieService
  private readonly route = inject(ActivatedRoute);
  private readonly movieService = inject(MovieService);

  //propiedad de entrada para recibir el identificador de la película desde el componente padre
  @Input() id?: string;

  //variables de señal para almacenar la película, el estado de carga y los mensajes de error
  movie = signal<Movie | null>(null);
  loading = signal(true);
  errorMessage = signal('');

  //método ngOnInit que se ejecuta al inicializar el componente
  ngOnInit(): void {
    //obtiene el identificador de la película desde la propiedad de entrada o desde los parámetros de la ruta
    const rawId = this.id ?? this.route.snapshot.paramMap.get('id');
    const movieId = Number(rawId);

    //valida el identificador de la película y maneja errores si es inválido
    //si el identificador de la película es inválido, se establece un mensaje de error y se detiene la carga
    if (!rawId || Number.isNaN(movieId) || movieId <= 0) {
      this.errorMessage.set('Identificador de película inválido.');
      this.loading.set(false);
      return;
    }

    //llamada al servicio para obtener los detalles de la película utilizando el identificador válido
    this.movieService.getMovieDetails(movieId).subscribe({
      next: (movieData) => {
        this.movie.set(movieData);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('No se pudo obtener la información detallada de la película.');
        this.loading.set(false);
      },
    });
  }

  //método para obtener la URL del backdrop de una película utilizando el servicio de películas
  getBackdropUrl(backdropPath: string | null | undefined): string {
    return this.movieService.getImageUrl(backdropPath, 'w780');
  }

  //método para obtener la URL del poster de una película utilizando el servicio de películas
  getPosterUrl(posterPath: string | null | undefined): string {
    return this.movieService.getImageUrl(posterPath, 'w500');
  }
}
