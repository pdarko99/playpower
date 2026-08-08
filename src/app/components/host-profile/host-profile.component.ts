import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { LISTING_DATA } from '../../data/listing.data';

@Component({
  selector: 'app-host-profile',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './host-profile.component.html',
  styleUrls: ['./host-profile.component.scss'],
})
export class HostProfileComponent {
  readonly host = LISTING_DATA.host;
}
