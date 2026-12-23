import { Component, Input } from '@angular/core';
import { CONFIRMATION_COPY } from '../../../constants/copy/confirmation.constant';
import type { InvitationInfoResponse } from '../../../interfaces/invitation.interface';
import {
  confirmedGuestNamesFromInvitation,
  formatGuestIndex,
} from '../../../utils/invitation-guests';

@Component({
  selector: 'app-confirmation-status',
  standalone: true,
  templateUrl: './confirmation-status.component.html',
})
export class ConfirmationStatusComponent {
  @Input() invitationData: InvitationInfoResponse | null = null;

  readonly copy = CONFIRMATION_COPY;

  get confirmedGuestNames(): string[] {
    return confirmedGuestNamesFromInvitation(this.invitationData);
  }

  guestIndex(value: number): string {
    return formatGuestIndex(value);
  }
}
