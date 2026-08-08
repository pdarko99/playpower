import { Injectable, signal, computed } from '@angular/core';
import { LISTING_DATA, Photo } from '../data/listing.data';

@Injectable({ providedIn: 'root' })
export class PhotoService {
  private photos = LISTING_DATA.photos;

  readonly isPhotoTourOpen = signal(false);
  readonly isLightboxOpen = signal(false);
  readonly currentPhotoIndex = signal(0);

  readonly currentPhoto = computed(() => this.photos[this.currentPhotoIndex()]);
  readonly totalPhotos = computed(() => this.photos.length);

  readonly categories = computed(() => {
    const cats = [...new Set(this.photos.map(p => p.category))];
    return cats;
  });

  getPhotosByCategory(category: string): Photo[] {
    return this.photos.filter(p => p.category === category);
  }

  getAllPhotos(): Photo[] {
    return this.photos;
  }

  openPhotoTour(): void {
    this.isPhotoTourOpen.set(true);
    document.body.classList.add('no-scroll');
  }

  closePhotoTour(): void {
    this.isPhotoTourOpen.set(false);
    document.body.classList.remove('no-scroll');
  }

  openLightbox(index: number): void {
    this.currentPhotoIndex.set(index);
    this.isLightboxOpen.set(true);
    document.body.classList.add('no-scroll');
  }

  closeLightbox(): void {
    this.isLightboxOpen.set(false);
    if (!this.isPhotoTourOpen()) {
      document.body.classList.remove('no-scroll');
    }
  }

  nextPhoto(): void {
    const next = (this.currentPhotoIndex() + 1) % this.photos.length;
    this.currentPhotoIndex.set(next);
  }

  previousPhoto(): void {
    const prev = (this.currentPhotoIndex() - 1 + this.photos.length) % this.photos.length;
    this.currentPhotoIndex.set(prev);
  }
}
