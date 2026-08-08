import { Component, signal, computed } from '@angular/core';
import { LISTING_DATA } from '../../data/listing.data';

@Component({
  selector: 'app-amenities',
  standalone: true,
  imports: [],
  templateUrl: './amenities.component.html',
  styleUrls: ['./amenities.component.scss'],
})
export class AmenitiesComponent {
  readonly listing = LISTING_DATA;
  readonly showAll = signal(false);

  readonly visibleAmenities = computed(() =>
    this.showAll() ? this.listing.amenities : this.listing.amenities.slice(0, 10)
  );

  readonly totalCount = this.listing.amenities.length;

  toggleShowAll(): void {
    this.showAll.set(!this.showAll());
  }

  getIcon(icon: string): string {
    const icons: Record<string, string> = {
      wifi: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
        <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
        <circle cx="12" cy="20" r="1" fill="currentColor"/>
      </svg>`,
      tv: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2"/>
        <path d="M8 21h8M12 17v4"/>
      </svg>`,
      kitchen: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/>
        <path d="M7 2v20"/>
        <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
      </svg>`,
      washer: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 6h18"/>
        <path d="M3 18h18"/>
        <rect x="3" y="2" width="18" height="20" rx="2"/>
        <circle cx="12" cy="12" r="4"/>
        <path d="M8.5 9.5a3.5 3.5 0 0 1 3.5 0"/>
      </svg>`,
      ac: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="12" y1="2" x2="12" y2="22"/>
        <path d="M8 6l4-4 4 4"/>
        <path d="M8 18l4 4 4-4"/>
        <path d="M2 12l20 0"/>
        <path d="M6 8l-4 4 4 4"/>
        <path d="M18 8l4 4-4 4"/>
      </svg>`,
      parking: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="2"/>
        <path d="M16 8h4l3 3v5h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>`,
      pool: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 12c.6.5 1.2 1 2.5 1C7 13 7 11 9.5 11s2.5 2 5 2 2.5-2 5-2 2.5 2 2.5 2"/>
        <path d="M2 17c.6.5 1.2 1 2.5 1C7 18 7 16 9.5 16s2.5 2 5 2 2.5-2 5-2 2.5 2 2.5 2"/>
        <path d="M16 7a4 4 0 0 0-8 0"/>
        <path d="M12 3v4"/>
      </svg>`,
      hot_tub: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 3v3M12 3v3M16 3v3"/>
        <path d="M2 9h20v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9z"/>
        <path d="M2 13h20"/>
        <path d="M6 16h.01M10 16h.01M14 16h.01M18 16h.01"/>
      </svg>`,
      elevator: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="2"/>
        <path d="M12 8l-4 4h8l-4-4z"/>
        <path d="M12 16l-4-4h8l-4 4z"/>
      </svg>`,
      gym: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 5v14"/>
        <path d="M18 5v14"/>
        <path d="M2 9v6"/>
        <path d="M22 9v6"/>
        <path d="M6 12h12"/>
      </svg>`,
      iron: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 19h16a2 2 0 0 0 0-4H4"/>
        <path d="M4 15V9a6 6 0 0 1 12 0h2"/>
        <line x1="12" y1="5" x2="12" y2="9"/>
      </svg>`,
      hair_dryer: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 12a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V7H2v5z"/>
        <path d="M6 7V5"/>
        <path d="M18 7V5"/>
        <path d="M12 7V3"/>
      </svg>`,
      first_aid: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M12 8v8M8 12h8"/>
      </svg>`,
      fire_extinguisher: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M15 6.5V4h1V2h-4v2h1v2.5"/>
        <path d="M9 22V10a3 3 0 0 1 6 0v12"/>
        <path d="M9 14h6"/>
        <path d="M9 10c-1.5 0-2.5-1-4-1a3 3 0 0 0 0 6c1.5 0 2.5-1 4-1"/>
      </svg>`,
      essentials: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>`,
      hangers: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20.38 18H3.62a1 1 0 0 1-.74-1.67L12 7"/>
        <path d="M12 7V3a1 1 0 0 1 2 0c0 1.37-.93 2-2 2"/>
      </svg>`,
    };
    return icons[icon] ?? icons['essentials'];
  }
}
