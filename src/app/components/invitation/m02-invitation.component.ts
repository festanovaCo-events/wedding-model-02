import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';
import { MODEL_02_ASSETS } from '../../constants/assets/m02.constant';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';
import { MODEL_02_IDENTITY } from '../../constants/identity/m02.constant';

@Component({
  selector: 'app-m02-invitation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './m02-invitation.component.html',
})
export class M02InvitationComponent {
  readonly weddingInfo = WEDDING_INFO;
  readonly info = MODEL_02_INFO;
  readonly identity = MODEL_02_IDENTITY;
  readonly assets = MODEL_02_ASSETS;
}
