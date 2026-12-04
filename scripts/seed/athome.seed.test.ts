import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { LOCALES } from './athome.seed';
import { atHomeDocument } from './toAtHome';

const model = (dir: string) => JSON.parse(readFileSync(new URL(`../../src/slices/${dir}/model.json`, import.meta.url), 'utf8'));
const modelDirs = ['AtHomeHero', 'AtHomeMaterials', 'AtHomeGallery', 'AtHomePlatform', 'AtHomeAchievements', 'AtHomeRepos', 'AtHomeTeam'];
const models = Object.fromEntries(modelDirs.map((d) => [model(d).id, model(d).variations[0].primary]));
const customType = JSON.parse(readFileSync(new URL('../../customtypes/athome/index.json', import.meta.url), 'utf8'));

/** Every string reachable in a value (for "no Base@Home" / non-empty checks). */
const strings = (v: unknown): string[] =>
  typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : [];

describe('athome seed', () => {
  it('builds one document per locale whose slices and fields match the Prismic models', () => {
    const choices = Object.keys(customType.json.Main.slices.config.choices);
    for (const lang of LOCALES) {
      const doc = atHomeDocument(lang);
      expect(doc.uid).toBe('athome');
      expect(doc.data.slices.map((s) => s.slice_type)).toEqual(choices);
      for (const s of doc.data.slices) {
        const fields = models[s.slice_type];
        expect(Object.keys(s.primary).sort(), s.slice_type).toEqual(Object.keys(fields).sort());
        for (const [k, f] of Object.entries<any>(fields)) {
          if (f.type !== 'Group') continue;
          for (const item of s.primary[k] as Record<string, unknown>[]) {
            expect(Object.keys(item).sort(), `${s.slice_type}.${k}`).toEqual(Object.keys(f.config.fields).sort());
          }
        }
      }
    }
  });

  it('has every title translated and no leftover Base@Home naming', () => {
    for (const lang of LOCALES) {
      const doc = atHomeDocument(lang);
      for (const s of doc.data.slices) expect((s.primary.title as string).length, `${lang} ${s.slice_type}`).toBeGreaterThan(3);
      expect(doc.data.meta_description).toMatch(/ROBBIE/);
      expect(strings(doc).some((t) => /Base@Home|ShiiSuii/.test(t))).toBe(false);
    }
    expect(atHomeDocument('es-ar').data.slices[3].primary.title).not.toBe(atHomeDocument('en-us').data.slices[3].primary.title);
  });

  it('keeps the facts given by the team', () => {
    const doc = atHomeDocument('en-us');
    const team = doc.data.slices.find((s) => s.slice_type === 'at_home_team')!.primary as any;
    expect(team.roles.map((r: any) => r.name)).toEqual(['Ricardo Bedin Grando', 'Pablo Moraes', 'Pablo Moraes (UruBots @Home)']);
    expect(team.roles[2].email).toBe('pablo.moraes@utec.edu.uy');
    expect(team.members).toHaveLength(14);
    expect(new Set(team.members.map((m: any) => m.area)).size).toBe(5);
    expect(strings(doc).some((t) => /advisor/i.test(t))).toBe(false);

    const repos = doc.data.slices.find((s) => s.slice_type === 'at_home_repos')!.primary as any;
    expect(repos.repos[0].link.url).toBe('https://github.com/UruBots/robbie-at-home');
    expect(repos.packages.map((p: any) => p.name)).toEqual(expect.arrayContaining(['base_athome_navigation', 'base_athome_mapping']));

    const ach = doc.data.slices.find((s) => s.slice_type === 'at_home_achievements')!.primary as any;
    expect(ach.publications).toHaveLength(5);
    expect(ach.all_publications_link.url).toBe('https://urubots.uy/en-us/research');
    expect((atHomeDocument('pt-br').data.slices[4].primary as any).history_link.url).toBe('https://urubots.uy/pt-br/award');
  });

  it('leaves the TDP and video buttons without link until the team uploads them', () => {
    const buttons = (atHomeDocument('en-us').data.slices[1].primary as any).buttons;
    expect(buttons.filter((b: any) => b.link.link_type === 'Any').map((b: any) => b.label)).toEqual(['Team Description Paper (PDF)', 'Qualification video']);
  });
});
