import { Component } from '@angular/core';
import { Svg } from '../svg/svg';

@Component({
  selector: 'app-hero',
  imports: [Svg],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {}
