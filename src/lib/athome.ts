/** In-page anchor of each RoboCup@Home section (slice type → element id). The hero has no anchor. */
export const ATHOME_ANCHORS: Record<string, string> = {
  at_home_materials: 'qualification',
  at_home_gallery: 'gallery',
  at_home_platform: 'platform',
  at_home_achievements: 'achievements',
  at_home_repos: 'open-source',
  at_home_team: 'team',
};

/** Groups people by their `area`, keeping the order in which areas and people appear. Nameless entries are skipped. */
export function groupByArea<T extends { area: string | null; name: string | null }>(people: T[]): { area: string; members: T[] }[] {
  const groups: { area: string; members: T[] }[] = [];
  for (const p of people) {
    if (!p.name) continue;
    const area = (p.area ?? '').trim();
    let group = groups.find((g) => g.area === area);
    if (!group) groups.push((group = { area, members: [] }));
    group.members.push(p);
  }
  return groups;
}

/** Links of the in-page navigation: every known section with a title, in page order. */
export function sectionNav(slices: { slice_type: string; primary: { title?: string | null } }[]): { id: string; label: string }[] {
  return slices.flatMap((s) => {
    const id = ATHOME_ANCHORS[s.slice_type];
    const label = s.primary?.title;
    return id && label ? [{ id, label }] : [];
  });
}
