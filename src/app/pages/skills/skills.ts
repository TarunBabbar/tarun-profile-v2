import { Component } from '@angular/core';
import { SKILL_GROUPS } from '../../data/profile';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-skills',
  imports: [Reveal],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  protected readonly groups = SKILL_GROUPS;
  protected readonly allTools = SKILL_GROUPS.flatMap((group) => group.items);
  protected readonly marqueeTools = [...this.allTools.slice(0, 16), ...this.allTools.slice(0, 16)];
}
