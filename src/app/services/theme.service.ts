import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  setTheme(theme: string) {
    const root = document.documentElement;
    switch (theme) {
      case 'dark':
        root.style.setProperty('--primary-color', '#00335C');
        root.style.setProperty('--accent-color', '#005599');
        root.style.setProperty('--text-color', '#FFFBD4');
        root.style.setProperty('--hover-pressed-color', '#368F36');
        root.style.setProperty('--disabled-color', '#005599');
        break;
      case 'light':
        root.style.setProperty('--primary-color', '#BF501B');
        root.style.setProperty('--accent-color', '#F26522');
        root.style.setProperty('--text-color', '#FFFBD4');
        root.style.setProperty('--hover-pressed-color', '#368F36');
        root.style.setProperty('--disabled-color', '#F26522');
        break;
    }
  }
}
