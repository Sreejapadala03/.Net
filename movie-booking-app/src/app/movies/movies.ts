
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieCard } from '../movie-card/movie-card';
import { Movie } from '../models/movie';
import { MOVIES } from '../data/movies-data';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, MovieCard],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies {
  movies: Movie[] = MOVIES;

  selectedLanguage = 'All';
  selectedStatus = 'All';

  languages: string[] = ['All', 'Telugu', 'Hindi', 'English'];

  statuses: string[] = [
    'All',
    'Now Showing',
    'Coming Soon',
    'Housefull'
  ];

  showTimings: string[] = [
    '10:00 AM',
    '1:00 PM',
    '4:00 PM',
    '7:00 PM'
  ];

  selectedTiming = '10:00 AM';

  get filteredMovies(): Movie[] {
    return this.movies.filter(movie => {
      const languageMatch =
        this.selectedLanguage === 'All' ||
        movie.language === this.selectedLanguage;

      const statusMatch =
        this.selectedStatus === 'All' ||
        movie.status === this.selectedStatus;

      return languageMatch && statusMatch;
    });
  }

  onLanguageChange(event: Event) {
    this.selectedLanguage =
      (event.target as HTMLSelectElement).value;
  }

  onStatusChange(event: Event) {
    this.selectedStatus =
      (event.target as HTMLSelectElement).value;
  }

  onTimingChange(event: Event) {
    this.selectedTiming =
      (event.target as HTMLSelectElement).value;
  }
}
