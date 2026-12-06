import { Component, computed, signal } from '@angular/core';
import { APPS, APP_FILTERS, AppFilter } from '../../data/profile';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-apps',
  imports: [Reveal],
  templateUrl: './apps.html',
  styleUrl: './apps.css',
})
export class Apps {
  protected readonly apps = APPS;
  protected readonly filters = APP_FILTERS;
  protected readonly filter = signal<AppFilter>('all');

  protected readonly filtered = computed(() => {
    const active = this.filter();
    return active === 'all' ? APPS : APPS.filter((app) => app.category === active);
  });

  protected readonly counts = computed<Record<AppFilter, number>>(() => ({
    all: APPS.length,
    live: APPS.filter((app) => app.category === 'live').length,
    source: APPS.filter((app) => app.category === 'source').length,
    framework: APPS.filter((app) => app.category === 'framework').length,
  }));
}
