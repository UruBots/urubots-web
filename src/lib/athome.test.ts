import { describe, it, expect } from 'vitest';
import { groupByArea, sectionNav, ATHOME_ANCHORS } from './athome';

describe('groupByArea', () => {
  it('groups members by area keeping the first-seen order of areas and members', () => {
    const out = groupByArea([
      { area: 'Software', name: 'A' },
      { area: 'Simulation', name: 'B' },
      { area: 'Software', name: 'C' },
    ]);
    expect(out.map((g) => g.area)).toEqual(['Software', 'Simulation']);
    expect(out[0].members.map((m) => m.name)).toEqual(['A', 'C']);
  });

  it('trims areas, skips members without a name and files empty areas under ""', () => {
    const out = groupByArea([
      { area: ' Software ', name: 'A' },
      { area: 'Software', name: '' },
      { area: null, name: 'B' },
    ]);
    expect(out).toEqual([
      { area: 'Software', members: [{ area: ' Software ', name: 'A' }] },
      { area: '', members: [{ area: null, name: 'B' }] },
    ]);
  });
});

describe('sectionNav', () => {
  it('lists the sections with a title, in page order, skipping the hero', () => {
    const nav = sectionNav([
      { slice_type: 'at_home_hero', primary: { title: 'ROBBIE' } },
      { slice_type: 'at_home_team', primary: { title: 'Team' } },
      { slice_type: 'at_home_materials', primary: { title: 'Qualification' } },
      { slice_type: 'at_home_gallery', primary: { title: null } },
      { slice_type: 'unknown', primary: { title: 'X' } },
    ]);
    expect(nav).toEqual([
      { id: ATHOME_ANCHORS.at_home_team, label: 'Team' },
      { id: ATHOME_ANCHORS.at_home_materials, label: 'Qualification' },
    ]);
  });
});
