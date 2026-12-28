
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Show } from '../../models/show';

import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';

@Component({
  selector: 'app-show-card',
  standalone: true,
  imports: [
    RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe
  ],
  template: `
    <div class="card h-100 shadow-sm">
      <img
        [src]="show?.image?.medium || 'https://placehold.co/300x400?text=No+Image'"
        class="card-img-top show-image"
        [alt]="show?.name || 'TV Show'"
      >

      <div class="card-body d-flex flex-column">
        <h5 class="card-title">{{ show.name }}</h5>

        <p><strong>Language:</strong> {{ show.language || 'Not Available' }}</p>
        <p><strong>Genres:</strong> {{ show.genres | genreFormat }}</p>
        <p><strong>Rating:</strong>
          {{ show.rating?.average ?? 'Not Rated' }}
          ({{ show.rating?.average | ratingStatus }})
        </p>
        <p><strong>Runtime:</strong> {{ show.runtime | runtimeFormat }}</p>
        <p><strong>Status:</strong>
          {{ show.status | showStatus }}
        </p>

        <a
          [routerLink]="['/shows', show.id]"
          class="btn btn-primary mt-auto"
        >
          View Details
        </a>
      </div>
    </div>
  `
})
export class ShowCard {
  @Input({ required: true }) show!: Show;
}
