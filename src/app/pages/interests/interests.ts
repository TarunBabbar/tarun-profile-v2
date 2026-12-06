import { Component } from '@angular/core';
import { INTERESTS, INTERESTS_INTRO, INTERESTS_LEARNER, INTERESTS_PRACTICE } from '../../data/profile';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-interests',
  imports: [Reveal],
  templateUrl: './interests.html',
  styleUrl: './interests.css',
})
export class Interests {
  protected readonly intro = INTERESTS_INTRO;
  protected readonly practice = INTERESTS_PRACTICE;
  protected readonly learner = INTERESTS_LEARNER;
  protected readonly interests = INTERESTS;
}
