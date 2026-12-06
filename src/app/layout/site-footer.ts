import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, NAV, PROFILE, SOCIALS } from '../data/profile';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
})
export class SiteFooter {
  protected readonly profile = PROFILE;
  protected readonly nav = NAV;
  protected readonly socials = SOCIALS;
  protected readonly contact = CONTACT;
  protected readonly year = new Date().getFullYear();
}
