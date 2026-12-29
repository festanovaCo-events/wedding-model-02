import { Component } from '@angular/core';
import { MODEL_02_ASSETS } from '../../constants/assets/m02.constant';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';

@Component({
  selector: 'app-m02-footer',
  standalone: true,
  templateUrl: './m02-footer.component.html',
})
export class M02FooterComponent {
  readonly info = MODEL_02_INFO;
  readonly assets = MODEL_02_ASSETS;
}
