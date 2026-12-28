
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Show } from '../../models/show';
import { ShowService } from '../../services/show';

import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';

@Component({
  selector: 'app-show-details',
  standalone: true,
  imports: [
    RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShowStatusPipe
  ],
  template: `
    <div class="container py-5">

      @if (loading) {
        <div class="text-center py-5">
          <div class="spinner-border text-primary"></div>
          <p>Loading show details...</p>
        </div>
      } @else if (errorMessage) {
        <div class="alert alert-danger">{{ errorMessage }}</div>
      } @else if (show) {

        <div class="card shadow">
          <div class="row g-0">

            <div class="col-md-4">
              <img
                [src]="show.image?.original || 'https://placehold.co/400x550?text=No+Image'"
                class="img-fluid details-image"
                [alt]="show.name"
              >
            </div>

            <div class="col-md-8">
              <div class="card-body p-4">

                <h2 class="fw-bold">{{ show.name }}</h2>

                <span class="badge bg-primary me-2">
                  {{ show.status | showStatus }}
                </span>

                <span class="badge bg-success">
                  {{ show.rating?.average ?? 'Not Rated' }}
                </span>

                <h5 class="mt-4">Description</h5>
                <div [innerHTML]="show.summary || 'No description available.'"></div>

                <p class="mt-3">
                  <strong>Language:</strong>
                  {{ show.language || 'Not Available' }}
                </p>

                <p>
                  <strong>Genres:</strong>
                  {{ show.genres | genreFormat }}
                </p>

                <p>
                  <strong>Rating:</strong>
                  {{ show.rating?.average ?? 'Not Rated' }}
                  ({{ show.rating?.average | ratingStatus }})
                </p>

                <p>
                  <strong>Runtime:</strong>
                  {{ show.runtime | runtimeFormat }}
                </p>

                <p>
                  <strong>Premiered:</strong>
                  {{ show.premiered || 'Not Available' }}
                </p>

                <p>
                  <strong>Status:</strong>
                  {{ show.status | showStatus }}
                </p>

                <p>
                  <strong>Official Website:</strong>

                  @if (show.officialSite) {
                    <a [href]="show.officialSite"
                       target="_blank"
                       rel="noopener">
                      Visit Website
                    </a>
                  } @else {
                    Not Available
                  }
                </p>

                <a
                  [routerLink]="['/shows', show.id, 'episodes']"
                  class="btn btn-primary mt-3"
                >
                  View Episodes
                </a>

                <a
                  routerLink="/shows"
                  class="btn btn-outline-secondary mt-3 ms-2"
                >
                  Back to Shows
                </a>

              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class ShowDetails implements OnInit {

  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  show: Show | null = null;
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid TV show ID.';
      return;
    }

    this.loading = true;

    this.showService.getShowById(id).subscribe({
      next: data => {
        this.show = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load show details.';
        this.loading = false;
      }
    });
  }
}
