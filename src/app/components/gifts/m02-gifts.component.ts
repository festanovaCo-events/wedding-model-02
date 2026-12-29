import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import GiftIcon from '@hugeicons/core-free-icons/GiftIcon';
import Mail01Icon from '@hugeicons/core-free-icons/Mail01Icon';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';

@Component({
  selector: 'app-m02-gifts',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m02-gifts.component.html',
})
export class M02GiftsComponent {
  readonly info = MODEL_02_INFO;
  readonly icons = {
    gift: GiftIcon,
    envelope: Mail01Icon,
  };
}
