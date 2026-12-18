import { Component } from '@angular/core';
import { HeaderComponent } from './header/header';
import { Movies } from './movies/movies';
import { FooterComponent } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    Movies,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
