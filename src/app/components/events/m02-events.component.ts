import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';
import { MODEL_02_IDENTITY } from '../../constants/identity/m02.constant';

@Component({
  selector: 'app-m02-events',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './m02-events.component.html',
})
export class M02EventsComponent {
  readonly events = [
    { title: MODEL_02_INFO.events.ceremony.title, ...MODEL_02_IDENTITY.events.ceremony },
    { title: MODEL_02_INFO.events.reception.title, ...MODEL_02_IDENTITY.events.reception },
  ];

  openLocation(url: string): void {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
