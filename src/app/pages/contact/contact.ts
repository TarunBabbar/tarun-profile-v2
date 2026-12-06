import { Component } from '@angular/core';
import { CONTACT, PROFILE, SOCIALS } from '../../data/profile';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-contact',
  imports: [Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected readonly contact = CONTACT;
  protected readonly profile = PROFILE;
  protected readonly socials = SOCIALS;
}
