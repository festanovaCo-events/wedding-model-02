import { Component } from '@angular/core';
import { CONFIRMATION_COPY } from '../../../constants/confirmation-copy';

@Component({
  selector: 'app-declined-status',
  standalone: true,
  templateUrl: './declined-status.component.html',
})
export class DeclinedStatusComponent {
  readonly copy = CONFIRMATION_COPY;
}
