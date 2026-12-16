//se importan los módulos necesarios de Angular y otros servicios
import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Movie } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';

//decorador @Component para definir el componente MovieListComponent
@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './movie-list.component.html',
  styleUrl: './movie-list.component.css',
})

//Clase MovieListComponent que implementa la interfaz OnInit
export class MovieListComponent implements OnInit {
  //inyección de dependencias para el servicio de películas
  private readonly movieService = inject(MovieService);

  //variables de señal para almacenar las películas, el estado de carga y los mensajes de error
  movies = signal<Movie[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  //método ngOnInit que se ejecuta al inicializar el componente
  ngOnInit(): void {
    //llamada al servicio para obtener las películas mejor valoradas
    this.movieService.getTopRatedMovies().subscribe({
      next: (response) => {
        //actualiza la señal de películas con los resultados obtenidos
        this.movies.set(response.results);
        this.loading.set(false);
      },
      error: () => {
        //si hay error, actualiza la señal de mensaje de error y cambia el estado de carga
        this.errorMessage.set(
          'No fue posible cargar las películas desde TMDB. Verifica tu API Key o conexión.'
        );
        this.loading.set(false);
      },
    });
  }

  //método para obtener la URL del poster de una película utilizando el servicio de películas
  getPosterUrl(posterPath: string | null): string {
    return this.movieService.getImageUrl(posterPath, 'w500');
  }
}
