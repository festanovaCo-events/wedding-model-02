import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import TicketsIcon from '@hugeicons/core-free-icons/TicketsIcon';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';
import { InvitationStateService } from '../../shared/services/invitation-state.service';

@Component({
  selector: 'app-m02-passes',
  standalone: true,
  imports: [CommonModule, HugeiconsIconComponent],
  templateUrl: './m02-passes.component.html',
})
export class M02PassesComponent {
  readonly info = MODEL_02_INFO;
  readonly icon = TicketsIcon;
  readonly reservedPasses$ = inject(InvitationStateService).seatsReserved$;
}
