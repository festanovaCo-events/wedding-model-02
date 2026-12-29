import { Component } from '@angular/core';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';

@Component({
  selector: 'app-m02-adults-only',
  standalone: true,
  templateUrl: './m02-adults-only.component.html',
})
export class M02AdultsOnlyComponent {
  readonly info = MODEL_02_INFO;
}
