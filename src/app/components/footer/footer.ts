import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  links1 = [
    'Open-Meteo',
    'Features',
    'Pricing',
    'About us & Contact',
    'Licence',
    'Terms & Privacy',
  ];
  links2 = [
    'Weather APIs',
    'Weather Forecast API',
    'Historical Weather API',
    'ECMWF API',
    'GFS & HRRR Forecast API',
    'Météo-France API',
    'DWD ICON API',
    'GEM API',
    'JMA API',
    'Met Norway API',
  ];
  links3 = [
    'Other APIs',
    'Ensamble API',
    'Climate Change API',
    'Marine Weather API',
    'Air Quality API',
    'Geocoding API',
    'Elevation API',
    'Flood API',
  ];
  links4 = [
    'External',
    'X',
    'Blog',
    'Github',
    'Mastodon',
    'Service status and uptime',
    'Model Updates Overview',
  ];
}
