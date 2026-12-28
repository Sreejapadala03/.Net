
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="home-section text-center">
      <div class="container">
        <h1 class="display-4 fw-bold">
          Welcome to TV Series Explorer
        </h1>

        <p class="lead mt-4">
          Discover your favourite television shows.
          Explore ratings, genres, details and episodes.
        </p>

        <p class="mb-4">
          Find information about thousands of TV shows
          using the TVmaze API.
        </p>

        <a routerLink="/shows" class="btn btn-primary btn-lg">
          Explore TV Shows
        </a>
      </div>
    </section>
  `
})
export class Home {}
