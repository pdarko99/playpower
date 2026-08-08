import { Component } from '@angular/core';
import { LISTING_DATA } from '../../data/listing.data';

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [],
  templateUrl: './location.component.html',
  styleUrls: ['./location.component.scss'],
})
export class LocationComponent {
  readonly listing = LISTING_DATA;
}
