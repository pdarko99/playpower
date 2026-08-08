import {
  Component,
  inject,
  HostListener,
  OnInit,
  AfterViewInit,
  ElementRef,
  ViewChild,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { PhotoService } from '../../services/photo.service';
import { LISTING_DATA, Photo } from '../../data/listing.data';

interface CategoryGroup {
  name: string;
  photos: Photo[];
  description: string;
  startIndex: number;
}

@Component({
  selector: 'app-photo-tour',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './photo-tour.component.html',
  styleUrls: ['./photo-tour.component.scss'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms ease', style({ opacity: 1 })),
      ]),
    ]),
  ],
})
export class PhotoTourComponent implements OnInit, AfterViewInit {
  readonly photoService = inject(PhotoService);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  readonly listing = LISTING_DATA;

  activeCategory = signal<string>('');
  categoryGroups: CategoryGroup[] = [];

  private allPhotos = LISTING_DATA.photos;

  ngOnInit(): void {
    this.buildCategoryGroups();
    if (this.categoryGroups.length > 0) {
      this.activeCategory.set(this.categoryGroups[0].name);
    }
  }

  ngAfterViewInit(): void {
    // Move focus into the tour so keyboard users start inside the dialog.
    this.focusables()[0]?.focus();
  }

  private focusables(): HTMLElement[] {
    return Array.from(
      this.host.nativeElement.querySelectorAll<HTMLElement>(
        'button, [href], input, [tabindex]:not([tabindex="-1"])'
      )
    ).filter(el => !el.hasAttribute('disabled') && el.offsetParent !== null);
  }

  @HostListener('document:keydown.Tab', ['$event'])
  @HostListener('document:keydown.shift.Tab', ['$event'])
  onTab(event: KeyboardEvent): void {
    // Yield to the lightbox when it is layered on top of the tour.
    if (!this.photoService.isPhotoTourOpen() || this.photoService.isLightboxOpen()) return;
    const items = this.focusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement as HTMLElement | null;
    if (!this.host.nativeElement.contains(active)) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  private buildCategoryGroups(): void {
    const categoryDescriptions: Record<string, string> = {
      'Living room': 'Sofa, Air conditioning, Ceiling Fan, TV',
      'Bathroom': 'Private jacuzzi and shower',
      'Bedroom': 'King size bed with premium linens',
      'Full bathroom': 'Modern bathroom with bathtub',
      'Kitchen': 'Fully equipped kitchen',
      'Gym': 'On-site fitness centre',
      'Exterior': 'Building exterior and surroundings',
      'Pool': 'Swimming pool and lounge area',
    };

    let runningIndex = 0;
    const seen = new Set<string>();
    const groups: CategoryGroup[] = [];

    for (const photo of this.allPhotos) {
      if (!seen.has(photo.category)) {
        seen.add(photo.category);
        const photosInCat = this.allPhotos.filter(p => p.category === photo.category);
        groups.push({
          name: photo.category,
          photos: photosInCat,
          description: categoryDescriptions[photo.category] ?? '',
          startIndex: runningIndex,
        });
      }
      runningIndex++;
    }

    this.categoryGroups = groups;
  }

  getPhotoGlobalIndex(photo: Photo): number {
    return this.allPhotos.findIndex(p => p.id === photo.id);
  }

  scrollToCategory(categoryName: string): void {
    this.activeCategory.set(categoryName);
    const id = this.getCategoryId(categoryName);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  getCategoryId(name: string): string {
    return 'category-' + name.toLowerCase().replace(/\s+/g, '-');
  }

  onPhotoClick(photo: Photo): void {
    const index = this.getPhotoGlobalIndex(photo);
    this.photoService.openLightbox(index);
  }

  close(): void {
    this.photoService.closePhotoTour();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    // When the lightbox is open on top of the tour, Escape should only
    // dismiss the lightbox (handled by LightboxComponent) and leave the tour open.
    if (this.photoService.isPhotoTourOpen() && !this.photoService.isLightboxOpen()) {
      this.close();
    }
  }

  trackByCategory(index: number, group: CategoryGroup): string {
    return group.name;
  }

  trackByPhoto(index: number, photo: Photo): number {
    return photo.id;
  }
}
