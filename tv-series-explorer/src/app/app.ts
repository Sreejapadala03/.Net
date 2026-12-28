
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer],
  template: `
    <div class="app-wrapper">

      <app-header></app-header>

      <main class="flex-grow-1">
        <router-outlet></router-outlet>
      </main>

      <app-footer></app-footer>

    </div>
  `
})
export class App {}
