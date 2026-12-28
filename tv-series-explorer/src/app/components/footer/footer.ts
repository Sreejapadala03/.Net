
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-dark text-white text-center py-4 mt-auto">
      <div class="container">

        <p class="mb-2">
          &copy; 2026 TV Series Explorer. All Rights Reserved.
        </p>

        <p class="mb-0">
          Data provided by
          <a
            href="https://www.tvmaze.com/"
            target="_blank"
            rel="noopener"
            class="text-info"
          >
            TVmaze
          </a>
        </p>

      </div>
    </footer>
  `
})
export class Footer {}
