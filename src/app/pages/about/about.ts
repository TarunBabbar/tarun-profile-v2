import { Component } from '@angular/core';
import { ABOUT_FACTS, CAPABILITIES, EDUCATION, PROFILE } from '../../data/profile';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-about',
  imports: [Reveal],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly profile = PROFILE;
  protected readonly facts = ABOUT_FACTS;
  protected readonly capabilities = CAPABILITIES;
  protected readonly education = EDUCATION;
}
