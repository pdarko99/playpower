import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { SectionNavComponent } from '../../components/section-nav/section-nav.component';
import { HeroGalleryComponent } from '../../components/hero-gallery/hero-gallery.component';
import { PropertyInfoComponent } from '../../components/property-info/property-info.component';
import { AmenitiesComponent } from '../../components/amenities/amenities.component';
import { ReviewsComponent } from '../../components/reviews/reviews.component';
import { LocationComponent } from '../../components/location/location.component';
import { CalendarComponent } from '../../components/calendar/calendar.component';
import { HostProfileComponent } from '../../components/host-profile/host-profile.component';
import { ThingsToKnowComponent } from '../../components/things-to-know/things-to-know.component';
import { NearbyComponent } from '../../components/nearby/nearby.component';
import { ReservationCardComponent } from '../../components/reservation-card/reservation-card.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { PhotoTourComponent } from '../../components/photo-tour/photo-tour.component';
import { LightboxComponent } from '../../components/lightbox/lightbox.component';
import { PhotoService } from '../../services/photo.service';

@Component({
  selector: 'app-listing-page',
  standalone: true,
  imports: [
    HeaderComponent,
    SectionNavComponent,
    HeroGalleryComponent,
    PropertyInfoComponent,
    AmenitiesComponent,
    ReviewsComponent,
    LocationComponent,
    CalendarComponent,
    HostProfileComponent,
    ThingsToKnowComponent,
    NearbyComponent,
    ReservationCardComponent,
    FooterComponent,
    PhotoTourComponent,
    LightboxComponent,
  ],
  templateUrl: './listing-page.component.html',
  styleUrl: './listing-page.component.scss',
})
export class ListingPageComponent {
  constructor(public photoService: PhotoService) {}
}
