import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';
import { MODEL_02_IDENTITY } from '../../constants/identity/m02.constant';
import { MODEL_02_TIMELINE_ICONS } from '../../constants/icons/m02-timeline-icons.constant';

@Component({
  selector: 'app-m02-timeline',
  standalone: true,
  imports: [CommonModule, HugeiconsIconComponent],
  templateUrl: './m02-timeline.component.html',
})
export class M02TimelineComponent {
  readonly heading = MODEL_02_INFO.timelineHeading;
  readonly timeline = MODEL_02_IDENTITY.timeline.map((item) => ({
    time: item.time,
    icon: item.icon,
    label: MODEL_02_INFO.timeline[item.icon],
  }));
  readonly timelineIcons = MODEL_02_TIMELINE_ICONS;
}
