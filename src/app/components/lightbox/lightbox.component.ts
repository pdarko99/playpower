import {
  Component,
  inject,
  HostListener,
  ElementRef,
  AfterViewInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  trigger,
  transition,
  style,
  animate,
  query,
  animateChild,
} from '@angular/animations';
import { PhotoService } from '../../services/photo.service';

@Component({
  selector: 'app-lightbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lightbox.component.html',
  styleUrls: ['./lightbox.component.scss'],
  animations: [
    trigger('overlayFade', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('200ms ease', style({ opacity: 1 })),
      ]),
      transition(':leave', [
        animate('200ms ease', style({ opacity: 0 })),
      ]),
    ]),
    trigger('photoFade', [
      transition('* => *', [
        style({ opacity: 0, transform: 'scale(0.97)' }),
        animate('250ms ease', style({ opacity: 1, transform: 'scale(1)' })),
      ]),
    ]),
  ],
})
export class LightboxComponent implements AfterViewInit {
  readonly photoService = inject(PhotoService);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);

  ngAfterViewInit(): void {
    // Move focus into the lightbox so keyboard users start inside the dialog.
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
    if (!this.photoService.isLightboxOpen()) return;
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

  get currentIndex(): number {
    return this.photoService.currentPhotoIndex();
  }

  get totalPhotos(): number {
    return this.photoService.totalPhotos();
  }

  get currentPhoto() {
    return this.photoService.currentPhoto();
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('lightbox-backdrop')) {
      this.photoService.closeLightbox();
    }
  }

  @HostListener('document:keydown.ArrowLeft')
  onArrowLeft(): void {
    if (this.photoService.isLightboxOpen()) {
      this.photoService.previousPhoto();
    }
  }

  @HostListener('document:keydown.ArrowRight')
  onArrowRight(): void {
    if (this.photoService.isLightboxOpen()) {
      this.photoService.nextPhoto();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.photoService.isLightboxOpen()) {
      this.photoService.closeLightbox();
    }
  }
}
