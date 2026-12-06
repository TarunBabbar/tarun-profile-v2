import { Component } from '@angular/core';
import { ROLES } from '../../data/profile';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-career',
  imports: [Reveal],
  templateUrl: './career.html',
  styleUrl: './career.css',
})
export class Career {
  protected readonly roles = ROLES;
  protected readonly path = [
    'Infosys · 2007—2010',
    'TCS · 2010—2016',
    'Varian · 2016—2017',
    'Coupa · 2018—2025',
    'AI R&D · 2025—2026',
    'Coforge · 2026—now',
  ];
}
