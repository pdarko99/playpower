import { Component, signal } from '@angular/core';
import { LISTING_DATA } from '../../data/listing.data';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [],
  templateUrl: './reviews.component.html',
  styleUrls: ['./reviews.component.scss'],
})
export class ReviewsComponent {
  readonly listing = LISTING_DATA;

  readonly expandedReviews = signal<Set<number>>(new Set());

  getProgressWidth(score: number): string {
    return `${(score / 5) * 100}%`;
  }

  isExpanded(id: number): boolean {
    return this.expandedReviews().has(id);
  }

  toggleExpand(id: number): void {
    const current = new Set(this.expandedReviews());
    if (current.has(id)) {
      current.delete(id);
    } else {
      current.add(id);
    }
    this.expandedReviews.set(current);
  }
}
