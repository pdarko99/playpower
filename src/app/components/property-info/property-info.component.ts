import { Component, signal } from '@angular/core';
import { LISTING_DATA } from '../../data/listing.data';

@Component({
  selector: 'app-property-info',
  standalone: true,
  imports: [],
  templateUrl: './property-info.component.html',
  styleUrls: ['./property-info.component.scss'],
})
export class PropertyInfoComponent {
  readonly listing = LISTING_DATA;
  readonly showMore = signal(false);

  toggleShowMore(): void {
    this.showMore.set(!this.showMore());
  }
}
