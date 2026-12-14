import { Service } from '@angular/core';

@Service()
export class ThemeService {
  setTheme(theme: string) {
    const root = document.documentElement;
    switch (theme) {
      case 'dark':
        root.style.setProperty('--primary-color', '#00335c');
        root.style.setProperty('--accent-color', '#005599');
        root.style.setProperty('--text-color', '#fef9c3');
        root.style.setProperty('--hover-pressed-color', '#003966');
        root.style.setProperty('--disabled-color', '#6b7885');
        break;
      case 'light':
        root.style.setProperty('--primary-color', '#F26522');
        root.style.setProperty('--accent-color', '#BF501B');
        root.style.setProperty('--text-color', '#fef9c3');
        root.style.setProperty('--hover-pressed-color', '#8C3B14');
        root.style.setProperty('--disabled-color', '#6b7885');
        break;
    }
  }
}
