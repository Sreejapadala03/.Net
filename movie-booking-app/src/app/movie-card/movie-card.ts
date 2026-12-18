
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../models/movie';
import { MovieHighlight } from '../directives/movie-highlight';
import { TrendingMovie } from '../directives/trending-movie';
import { ShortDescriptionPipe } from '../pipes/short-description-pipe';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [
    CommonModule,
    MovieHighlight,
    TrendingMovie,
    ShortDescriptionPipe
  ],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCard {
  @Input() movie!: Movie;
  @Input() showTiming: string = '10:00 AM';

  bookTicket() {
    if (
      this.movie.availableSeats > 0 &&
      this.movie.status === 'Now Showing'
    ) {
      this.movie.availableSeats--;

      if (this.movie.availableSeats === 0) {
        this.movie.status = 'Housefull';
      }

      alert(
        'Booking Successful!\n\n' +
        'Movie: ' + this.movie.name + '\n' +
        'Language: ' + this.movie.language + '\n' +
        'Show Timing: ' + this.showTiming + '\n' +
        'Ticket Price: ₹' + this.movie.ticketPrice + '\n' +
        'Remaining Seats: ' + this.movie.availableSeats
      );
    }
  }

  get seatPercentage(): number {
    return (this.movie.availableSeats / this.movie.totalSeats) * 100;
  }
}
