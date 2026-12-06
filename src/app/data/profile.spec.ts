import { APPS, APP_FILTERS, NAV, PILLARS, ROLES, SKILL_GROUPS } from './profile';

describe('profile content', () => {
  it('has 11 systems with unique ids', () => {
    expect(APPS).toHaveLength(11);
    expect(new Set(APPS.map((app) => app.id)).size).toBe(APPS.length);
  });

  it('gives every system at least one working link', () => {
    for (const app of APPS) {
      expect(Boolean(app.live || app.source), app.name).toBe(true);
    }
  });

  it('gives every live app a live URL', () => {
    const live = APPS.filter((app) => app.category === 'live');
    expect(live.length).toBeGreaterThan(0);
    for (const app of live) {
      expect(app.live, app.name).toMatch(/^https:\/\//);
    }
  });

  it('keeps the filter counts consistent', () => {
    expect(APP_FILTERS.map((filter) => filter.id)).toEqual(['all', 'live', 'source', 'framework']);
    expect(APPS.filter((app) => app.category === 'source')).toHaveLength(2);
    expect(APPS.filter((app) => app.category === 'framework')).toHaveLength(2);
  });

  it('has six unique site sections', () => {
    expect(NAV).toHaveLength(6);
    expect(new Set(NAV.map((item) => item.path)).size).toBe(6);
    expect(NAV.every((item) => item.path.startsWith('/'))).toBe(true);
  });

  it('has six career chapters with a current role', () => {
    expect(ROLES).toHaveLength(6);
    expect(ROLES.filter((role) => role.current)).toHaveLength(1);
    expect(ROLES[0].pipelines).toHaveLength(2);
  });

  it('has six populated skill groups', () => {
    expect(SKILL_GROUPS).toHaveLength(6);
    expect(SKILL_GROUPS.every((group) => group.items.length > 0)).toBe(true);
  });

  it('points every home pillar at a real route', () => {
    const paths = new Set(NAV.map((item) => item.path));
    expect(PILLARS).toHaveLength(3);
    expect(PILLARS.every((pillar) => paths.has(pillar.link))).toBe(true);
  });
});
