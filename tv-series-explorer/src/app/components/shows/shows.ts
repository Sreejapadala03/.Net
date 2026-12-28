
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Show } from '../../models/show';
import { ShowService } from '../../services/show';
import { ShowCard } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  standalone: true,
  imports: [FormsModule, ShowCard],
  template: `
    <div class="container py-5">
      <h2 class="text-center mb-4">Explore TV Shows</h2>

      <input
        class="form-control mb-4"
        type="text"
        placeholder="Search TV shows..."
        [(ngModel)]="searchText"
        (input)="searchShows()"
      >

      <div class="row g-3 mb-3">
        <div class="col-md-3">
          <select class="form-select" [(ngModel)]="languageFilter">
            <option value="">All Languages</option>
            @for (language of languages; track language) {
              <option [value]="language">{{ language }}</option>
            }
          </select>
        </div>

        <div class="col-md-3">
          <select class="form-select" [(ngModel)]="genreFilter">
            <option value="">All Genres</option>
            @for (genre of genres; track genre) {
              <option [value]="genre">{{ genre }}</option>
            }
          </select>
        </div>

        <div class="col-md-3">
          <select class="form-select" [(ngModel)]="ratingFilter">
            <option value="">All Ratings</option>
            <option value="8">8 and above</option>
            <option value="6">6 and above</option>
            <option value="0">Below 6</option>
          </select>
        </div>

        <div class="col-md-3">
          <select class="form-select" [(ngModel)]="statusFilter">
            <option value="">All Statuses</option>
            @for (status of statuses; track status) {
              <option [value]="status">{{ status }}</option>
            }
          </select>
        </div>
      </div>

      <div class="text-center mb-4">
        <button class="btn btn-primary" (click)="applyFilters()">
          Apply Filters
        </button>
        <button class="btn btn-secondary ms-2" (click)="clearFilters()">
          Clear Filters
        </button>
      </div>

      @if (loading) {
        <div class="text-center py-5">
          <div class="spinner-border text-primary"></div>
          <p>Loading TV shows...</p>
        </div>
      } @else if (errorMessage) {
        <div class="alert alert-danger text-center">
          {{ errorMessage }}
          <button class="btn btn-sm btn-danger ms-2" (click)="loadShows()">
            Try Again
          </button>
        </div>
      } @else if (filteredShows.length === 0) {
        <div class="alert alert-warning text-center">
          No Shows Found
        </div>
      } @else {
        <p>Showing {{ filteredShows.length }} TV shows</p>

        <div class="row g-4">
          @for (show of filteredShows; track show.id) {
            <div class="col-sm-6 col-lg-4 col-xl-3">
              <app-show-card [show]="show"></app-show-card>
            </div>
          }
        </div>
      }
    </div>
  `
})
export class Shows implements OnInit {

  private showService = inject(ShowService);

  allShows: Show[] = [];
  filteredShows: Show[] = [];

  loading = false;
  errorMessage = '';

  searchText = '';
  languageFilter = '';
  genreFilter = '';
  ratingFilter = '';
  statusFilter = '';

  languages: string[] = [];
  genres: string[] = [];
  statuses: string[] = [];

  ngOnInit(): void {
    this.loadShows();
  }

  loadShows(): void {
    this.loading = true;
    this.errorMessage = '';

    this.showService.getAllShows().subscribe({
      next: (data) => {
        this.allShows = data || [];

        this.languages = [...new Set(
          this.allShows.map(s => s.language).filter(
            (v): v is string => !!v
          )
        )].sort();

        this.genres = [...new Set(
          this.allShows.flatMap(s => s.genres || [])
        )].sort();

        this.statuses = [...new Set(
          this.allShows.map(s => s.status).filter(
            (v): v is string => !!v
          )
        )].sort();

        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load TV shows. Please try again.';
        this.loading = false;
      }
    });
  }

  searchShows(): void {
    const query = this.searchText.trim();

    if (!query) {
      this.loadShows();
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.showService.searchShows(query).subscribe({
      next: (results) => {
        this.allShows = results.map(item => item.show);
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Search failed. Please try again.';
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    this.filteredShows = this.allShows.filter(show => {

      const matchesLanguage =
        !this.languageFilter || show.language === this.languageFilter;

      const matchesGenre =
        !this.genreFilter || show.genres?.includes(this.genreFilter);

      const rating = show.rating?.average;

      const matchesRating =
        !this.ratingFilter ||
        (this.ratingFilter === '8' && rating != null && rating >= 8) ||
        (this.ratingFilter === '6' && rating != null && rating >= 6) ||
        (this.ratingFilter === '0' && rating != null && rating < 6);

      const matchesStatus =
        !this.statusFilter || show.status === this.statusFilter;

      return matchesLanguage && matchesGenre &&
        matchesRating && matchesStatus;
    });
  }

  clearFilters(): void {
    this.searchText = '';
    this.languageFilter = '';
    this.genreFilter = '';
    this.ratingFilter = '';
    this.statusFilter = '';
    this.loadShows();
  }
}
