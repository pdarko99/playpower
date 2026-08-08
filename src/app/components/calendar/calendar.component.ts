import { Component, signal, computed } from '@angular/core';

interface DayCell {
  day: number | null;   // null = leading blank
  past: boolean;
}

interface MonthView {
  label: string;        // e.g. "December 2025"
  weeks: DayCell[][];
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [],
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss'],
})
export class CalendarComponent {
  readonly weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  // The reference page opens on a two-month view; we anchor to Dec 2025 / Jan 2026.
  private readonly anchor = signal(new Date(2025, 11, 1)); // month is 0-indexed

  readonly months = computed<MonthView[]>(() => {
    const base = this.anchor();
    return [0, 1].map(offset =>
      this.buildMonth(base.getFullYear(), base.getMonth() + offset)
    );
  });

  private buildMonth(year: number, month: number): MonthView {
    const first = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startWeekday = first.getDay();
    const today = new Date(2025, 11, 1); // reference "today"

    const cells: DayCell[] = [];
    for (let i = 0; i < startWeekday; i++) {
      cells.push({ day: null, past: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      cells.push({ day: d, past: date < today });
    }
    while (cells.length % 7 !== 0) {
      cells.push({ day: null, past: false });
    }

    const weeks: DayCell[][] = [];
    for (let i = 0; i < cells.length; i += 7) {
      weeks.push(cells.slice(i, i + 7));
    }

    return {
      label: first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      weeks,
    };
  }

  prev(): void {
    const d = this.anchor();
    this.anchor.set(new Date(d.getFullYear(), d.getMonth() - 1, 1));
  }

  next(): void {
    const d = this.anchor();
    this.anchor.set(new Date(d.getFullYear(), d.getMonth() + 1, 1));
  }
}
