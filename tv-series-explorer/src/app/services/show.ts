import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timeout } from 'rxjs';
import { Show, Episode } from '../models/show';

@Injectable({
  providedIn: 'root'
})
export class ShowService {
  private http = inject(HttpClient);
  private apiUrl = 'https://api.tvmaze.com';

  getAllShows(): Observable<Show[]> {
    return this.http
      .get<Show[]>(`${this.apiUrl}/shows?page=0`)
      .pipe(timeout(15000));
  }

  getShowById(id: number): Observable<Show> {
    return this.http
      .get<Show>(`${this.apiUrl}/shows/${id}`)
      .pipe(timeout(15000));
  }

  searchShows(name: string): Observable<{ show: Show }[]> {
    return this.http
      .get<{ show: Show }[]>(
        `${this.apiUrl}/search/shows?q=${encodeURIComponent(name)}`
      )
      .pipe(timeout(15000));
  }

  getEpisodesByShowId(id: number): Observable<Episode[]> {
    return this.http
      .get<Episode[]>(`${this.apiUrl}/shows/${id}/episodes`)
      .pipe(timeout(15000));
  }
}
