import { Component, inject } from '@angular/core';
import { PhotoService } from '../../services/photo.service';
import { LISTING_DATA } from '../../data/listing.data';

@Component({
  selector: 'app-hero-gallery',
  standalone: true,
  imports: [],
  templateUrl: './hero-gallery.component.html',
  styleUrls: ['./hero-gallery.component.scss'],
})
export class HeroGalleryComponent {
  readonly photoService = inject(PhotoService);
  readonly photos = LISTING_DATA.photos.slice(0, 5);
}
