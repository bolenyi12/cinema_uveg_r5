//importaciones necesarias para el servicio de películas
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movie, MovieResponse } from '../models/movie.model';

//Inyectable decorador para que el servicio pueda ser inyectado en otros componentes o servicios
@Injectable({
  providedIn: 'root',
})

//Clase MovieService que proporciona métodos para interactuar con la API de películas
export class MovieService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://api.themoviedb.org/3';
  private readonly imageBaseUrl = 'https://image.tmdb.org/t/p';
  private readonly apiKey = 'apiKey';

  //Método para obtener las películas mejor valoradas desde la API
  getTopRatedMovies(language = 'es-MX', page = 1): Observable<MovieResponse> {
    const params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('language', language)
      .set('page', page);
    //Realiza una solicitud HTTP GET a la API
    return this.http.get<MovieResponse>(`${this.baseUrl}/movie/top_rated`, { params });
  }

  //Método para obtener los detalles de una película específica desde la API
  getMovieDetails(id: number, language = 'es-MX'): Observable<Movie> {
    const params = new HttpParams()
      .set('api_key', this.apiKey)
      .set('language', language);
    //Realiza una solicitud HTTP GET a la API para obtener los detalles de la película
    return this.http.get<Movie>(`${this.baseUrl}/movie/${id}`, { params });
  }

  //Método para obtener la URL completa de una imagen de película
  getImageUrl(
    path: string | null | undefined,
    //Tamaño de la imagen a obtener
    size: 'w200' | 'w300' | 'w500' | 'w780' | 'original' = 'w500'
  ): string {
    //Si no hay una ruta de imagen proporcionada, devuelve una URL de marcador de posición
    //El marcador de posición es una imagen genérica que indica que no hay imagen disponible
    if (!path) {
      return 'https://placehold.co/500x750/eef2ff/130a80?text=Sin+Imagen';
    }
    return `${this.imageBaseUrl}/${size}${path}`;
  }
}
