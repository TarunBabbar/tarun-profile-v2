import { Component, ElementRef, HostListener, computed, effect, inject, input, output, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { APPS, NAV, SKILL_GROUPS, SOCIALS } from '../data/profile';

interface PaletteItem {
  key: string;
  label: string;
  meta: string;
  group: string;
  path?: string;
  href?: string;
}

@Component({
  selector: 'app-command-menu',
  templateUrl: './command-menu.html',
  styleUrl: './command-menu.css',
})
export class CommandMenu {
  private readonly router = inject(Router);
  private readonly inputRef = viewChild<ElementRef<HTMLInputElement>>('search');

  readonly open = input(false);
  readonly close = output<void>();

  protected readonly query = signal('');
  protected readonly active = signal(0);

  private readonly all: PaletteItem[] = [
    ...NAV.map((item) => ({
      key: `nav-${item.path}`,
      label: item.label,
      meta: item.blurb,
      group: 'Pages',
      path: item.path,
    })),
    ...APPS.map((app) => ({
      key: `app-${app.id}`,
      label: app.name,
      meta: app.tagline,
      group: 'Systems',
      path: '/apps',
    })),
    ...SKILL_GROUPS.map((group) => ({
      key: `skill-${group.index}`,
      label: group.title,
      meta: `${group.items.length} tools`,
      group: 'Skills',
      path: '/skills',
    })),
    ...SOCIALS.map((social) => ({
      key: `social-${social.label}`,
      label: social.label,
      meta: social.handle,
      group: 'Elsewhere',
      href: social.href,
    })),
  ];

  protected readonly items = computed<PaletteItem[]>(() => {
    const q = this.query().trim().toLowerCase();
    const pool = q
      ? this.all.filter((item) => `${item.label} ${item.meta} ${item.group}`.toLowerCase().includes(q))
      : this.all.filter((item) => item.group !== 'Skills');
    return pool.slice(0, 14);
  });

  constructor() {
    effect(() => {
      if (this.open()) {
        this.query.set('');
        this.active.set(0);
        queueMicrotask(() => this.inputRef()?.nativeElement.focus());
      }
    });

    effect(() => {
      const max = this.items().length - 1;
      if (this.active() > max) this.active.set(Math.max(0, max));
    });
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.open()) this.close.emit();
  }

  protected onQuery(value: string): void {
    this.query.set(value);
    this.active.set(0);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const items = this.items();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.active.update((index) => (items.length ? (index + 1) % items.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.active.update((index) => (items.length ? (index - 1 + items.length) % items.length : 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const item = items[this.active()];
      if (item) this.go(item);
    }
  }

  protected go(item: PaletteItem): void {
    if (item.href) {
      window.open(item.href, '_blank', 'noopener');
    } else if (item.path) {
      void this.router.navigateByUrl(item.path);
    }
    this.close.emit();
  }
}
