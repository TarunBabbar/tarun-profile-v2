import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APPS, HOME_APP_IDS, NAV, PILLARS, PROFILE, SOCIALS, STATS } from '../../data/profile';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Reveal],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly profile = PROFILE;
  protected readonly stats = STATS;
  protected readonly pillars = PILLARS;
  protected readonly nav = NAV;
  protected readonly socials = SOCIALS;
  protected readonly homeApps = HOME_APP_IDS.map((id) => APPS.find((app) => app.id === id)).filter(
    (app): app is NonNullable<typeof app> => Boolean(app),
  );
  protected readonly appCount = APPS.length;
}
