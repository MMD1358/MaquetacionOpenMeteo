import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-svg',
  imports: [],
  templateUrl: './svg.html',
  styleUrl: './svg.css',
})
export class Svg {
  @Input({ required: true }) iconName!:
    | 'logo-cloud-sun'
    | 'github'
    | 'x'
    | 'nightmode'
    | 'map'
    | 'watch'
    | 'archive'
    | 'key'
    | 'lightbulb'
    | 'mailbox';
}
