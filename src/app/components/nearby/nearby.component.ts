import { Component, ElementRef, ViewChild, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { LISTING_DATA } from '../../data/listing.data';

@Component({
  selector: 'app-nearby',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './nearby.component.html',
  styleUrls: ['./nearby.component.scss'],
})
export class NearbyComponent {
  readonly stays = LISTING_DATA.nearby;

  // Two "pages" like the reference (1 / 2)
  readonly totalPages = 2;
  readonly page = signal(1);

  @ViewChild('track') track!: ElementRef<HTMLElement>;

  scroll(dir: 1 | -1): void {
    const el = this.track?.nativeElement;
    if (!el) return;
    const amount = el.clientWidth * 0.9;
    el.scrollBy({ left: dir * amount, behavior: 'smooth' });
    this.page.set(dir === 1 ? Math.min(this.totalPages, this.page() + 1) : Math.max(1, this.page() - 1));
  }
}
