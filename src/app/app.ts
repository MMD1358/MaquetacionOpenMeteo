import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cards } from './components/cards/cards';
import { Footer } from './components/footer/footer';
import { Hero } from './components/hero/hero';
import { LowerHero } from './components/lower-hero/lower-hero';
import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, LowerHero, Cards, Hero, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('OpenMeteo-Angular');
}
