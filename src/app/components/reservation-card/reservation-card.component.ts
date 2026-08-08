import { Component } from '@angular/core';
import { LISTING_DATA } from '../../data/listing.data';

@Component({
  selector: 'app-reservation-card',
  standalone: true,
  imports: [],
  templateUrl: './reservation-card.component.html',
  styleUrls: ['./reservation-card.component.scss'],
})
export class ReservationCardComponent {
  readonly listing = LISTING_DATA;

  readonly nights = 5;
  readonly guests = 2;
  readonly checkIn = '10/18/2026';
  readonly checkOut = '10/23/2026';
  readonly totalForStay = (28499).toLocaleString('en-IN');
}
