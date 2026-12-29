import { AnimationOptions, LottieComponent } from 'ngx-lottie';
import { Component } from '@angular/core';
import { WEDDING_INFO } from '../../../../constants/identity/wedding.constant';

@Component({
  selector: 'app-loader-heart',
  standalone: true,
  imports: [LottieComponent],
  templateUrl: './loader-heart.component.html',
  styleUrls: ['./loader-heart.component.css'],
})
export class LoaderHeartComponent {
  options: AnimationOptions = {
    animationData: WEDDING_INFO.animations.heart,
    loop: true,
    autoplay: true,
  };
}
