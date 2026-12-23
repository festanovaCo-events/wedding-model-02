import { Component } from '@angular/core';
import { CONFIRMATION_COPY } from '../../../constants/copy/confirmation.constant';

@Component({
  selector: 'app-declined-status',
  standalone: true,
  templateUrl: './declined-status.component.html',
})
export class DeclinedStatusComponent {
  readonly copy = CONFIRMATION_COPY;
}
