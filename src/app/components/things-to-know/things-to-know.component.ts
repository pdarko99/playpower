import { Component } from '@angular/core';

interface KnowColumn {
  icon: 'cancel' | 'rules' | 'safety';
  title: string;
  lines: string[];
}

@Component({
  selector: 'app-things-to-know',
  standalone: true,
  imports: [],
  templateUrl: './things-to-know.component.html',
  styleUrls: ['./things-to-know.component.scss'],
})
export class ThingsToKnowComponent {
  readonly columns: KnowColumn[] = [
    {
      icon: 'cancel',
      title: 'Cancellation policy',
      lines: [
        'Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.',
        'Review this host’s full policy for details.',
      ],
    },
    {
      icon: 'rules',
      title: 'House rules',
      lines: ['Check-in after 2:00 pm', 'Checkout before 11:00 am', '3 guests maximum'],
    },
    {
      icon: 'safety',
      title: 'Safety & property',
      lines: [
        'Carbon monoxide alarm not reported',
        'Smoke alarm not reported',
        'Exterior security cameras on property',
      ],
    },
  ];
}
