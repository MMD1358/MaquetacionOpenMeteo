import { Component } from '@angular/core';
import { Svg } from '../svg/svg';

@Component({
  selector: 'app-navbar',
  imports: [Svg],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  links = ['Open-Meteo', 'Home', 'Features', 'Pricing', 'API Docs'];
}
