import { Component, HostListener, AfterViewInit, signal } from '@angular/core';
import { LISTING_DATA } from '../../data/listing.data';

interface NavSection {
  id: string;
  label: string;
}

@Component({
  selector: 'app-section-nav',
  standalone: true,
  imports: [],
  templateUrl: './section-nav.component.html',
  styleUrls: ['./section-nav.component.scss'],
})
export class SectionNavComponent implements AfterViewInit {
  readonly listing = LISTING_DATA;
  readonly priceLabel = '₹' + (28499).toLocaleString('en-IN');

  readonly sections: NavSection[] = [
    { id: 'section-photos', label: 'Photos' },
    { id: 'section-amenities', label: 'Amenities' },
    { id: 'section-reviews', label: 'Reviews' },
    { id: 'section-location', label: 'Location' },
  ];

  readonly visible = signal(false);
  readonly active = signal<string>('section-photos');

  private readonly barHeight = 76;

  ngAfterViewInit(): void {
    this.evaluate();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.evaluate();
  }

  private evaluate(): void {
    // Show the bar once the hero ("Photos") has scrolled past the top.
    const hero = document.getElementById('section-photos');
    if (hero) {
      this.visible.set(hero.getBoundingClientRect().bottom < this.barHeight);
    }

    // Scroll-spy: the active section is the last one whose top has crossed the bar.
    let current = this.sections[0].id;
    for (const s of this.sections) {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top <= this.barHeight + 24) {
        current = s.id;
      }
    }
    this.active.set(current);
  }

  goto(id: string): void {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - this.barHeight;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}
