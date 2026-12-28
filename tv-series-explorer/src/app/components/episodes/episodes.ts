
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Episode } from '../../models/show';
import { ShowService } from '../../services/show';

import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';

@Component({
  selector: 'app-episodes',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    RuntimeFormatPipe,
    ShortDescriptionPipe
  ],
  template: `
    <div class="container py-5">

      <h2 class="text-center mb-4">TV Show Episodes</h2>

      @if (loading) {
        <div class="text-center py-5">
          <div class="spinner-border text-primary"></div>
          <p>Loading episodes...</p>
        </div>
      } @else if (errorMessage) {
        <div class="alert alert-danger">{{ errorMessage }}</div>
      } @else {

        <div class="row mb-4">
          <div class="col-md-4">
            <label class="form-label fw-bold">Filter by Season</label>

            <select class="form-select" [(ngModel)]="selectedSeason">
              <option value="">All Seasons</option>

              @for (season of seasons; track season) {
                <option [value]="season">Season {{ season }}</option>
              }
            </select>
          </div>
        </div>

        @if (filteredEpisodes.length === 0) {
          <div class="alert alert-warning text-center">
            No Episodes Found
          </div>
        } @else {

          <div class="row g-4">

            @for (episode of filteredEpisodes; track episode.id) {
              <div class="col-md-6 col-lg-4">

                <div class="card h-100 shadow-sm">

                  <img
                    [src]="episode.image?.medium || 'https://placehold.co/400x220?text=No+Image'"
                    class="card-img-top episode-image"
                    [alt]="episode.name"
                  >

                  <div class="card-body">

                    <h5 class="card-title">{{ episode.name }}</h5>

                    <span class="badge bg-primary">
                      Season {{ episode.season }}
                    </span>

                    <span class="badge bg-success ms-2">
                      Episode {{ episode.number ?? 'N/A' }}
                    </span>

                    <p class="mt-3">
                      <strong>Runtime:</strong>
                      {{ episode.runtime | runtimeFormat }}
                    </p>

                    <p>
                      <strong>Air Date:</strong>
                      {{ episode.airdate || 'Not Available' }}
                    </p>

                    <p>
                      {{ episode.summary | shortDescription:150 }}
                    </p>

                  </div>
                </div>
              </div>
            }

          </div>
        }
      }

      <a
        [routerLink]="['/shows', showId]"
        class="btn btn-primary mt-4"
      >
        Back to Show Details
      </a>

    </div>
  `
})
export class Episodes implements OnInit {

  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);

  showId = 0;
  episodes: Episode[] = [];
  selectedSeason = '';

  loading = false;
  errorMessage = '';

  get seasons(): number[] {
    return [...new Set(
      this.episodes.map(ep => ep.season)
    )].sort((a, b) => a - b);
  }

  get filteredEpisodes(): Episode[] {
    if (!this.selectedSeason) {
      return this.episodes;
    }

    return this.episodes.filter(
      ep => ep.season === Number(this.selectedSeason)
    );
  }

  ngOnInit(): void {
    this.showId = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(this.showId) || this.showId <= 0) {
      this.errorMessage = 'Invalid TV show ID.';
      return;
    }

    this.loading = true;

    this.showService.getEpisodesByShowId(this.showId).subscribe({
      next: data => {
        this.episodes = data || [];
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load episodes.';
        this.loading = false;
      }
    });
  }
}
