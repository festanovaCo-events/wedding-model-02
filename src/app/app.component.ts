import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ACTIVE_THEME } from './shared/themes/active-theme';
import { applyThemeStyleProperties } from './shared/themes/theme-utils';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  ngOnInit(): void {
    applyThemeStyleProperties(ACTIVE_THEME, document.documentElement);
  }
}
