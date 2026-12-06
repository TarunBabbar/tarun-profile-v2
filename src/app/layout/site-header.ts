import { Component, HostListener, effect, inject, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV, PROFILE, SOCIALS } from '../data/profile';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeader {
  protected readonly nav = NAV;
  protected readonly profile = PROFILE;
  protected readonly socials = SOCIALS;
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);
  readonly openSearch = output<void>();

  constructor() {
    effect(() => {
      document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
    });
  }

  @HostListener('window:scroll')
  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected openSearchMenu(): void {
    this.menuOpen.set(false);
    this.openSearch.emit();
  }
}
