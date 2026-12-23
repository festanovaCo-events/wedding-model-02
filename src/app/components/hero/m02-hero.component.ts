import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MODEL_02_ASSETS } from '../../constants/assets/m02.constant';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';
import { MODEL_02_IDENTITY } from '../../constants/identity/m02.constant';

@Component({
  selector: 'app-m02-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './m02-hero.component.html',
})
export class M02HeroComponent {
  readonly info = MODEL_02_INFO;
  readonly identity = MODEL_02_IDENTITY;
  readonly assets = MODEL_02_ASSETS;
}
