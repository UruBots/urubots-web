import { achievements, hero, materials, gallery, platform, repos, seo, team, SITE, type AtHomeLocale, type ByLocale } from './athome.seed.ts';

const EMPTY_LINK = { link_type: 'Any' };
const web = (url: string | null, newTab = true) => (url ? { link_type: 'Web', url, ...(newTab ? { target: '_blank' } : {}) } : EMPTY_LINK);
const role = (r: ByLocale | null, lang: AtHomeLocale) => (r ? r[lang] : '');

const slice = (slice_type: string, primary: Record<string, unknown>) => ({
  slice_type,
  slice_label: null,
  variation: 'default',
  version: 'initial',
  primary,
  items: [],
});

/** The slices of the `athome` document for one locale, in page order, in the shape the Migration API expects. */
export function atHomeSlices(lang: AtHomeLocale) {
  return [
    slice('at_home_hero', {
      eyebrow: hero.eyebrow[lang],
      title: hero.title[lang],
      description: hero.description[lang],
      event: hero.event[lang],
      image: {},
    }),
    slice('at_home_materials', {
      title: materials.title[lang],
      buttons: materials.buttons.map((b) => ({ label: b.label[lang], link: web(b.href ? b.href(lang) : null, b.newTab), primary: b.primary })),
      videos_title: materials.videosTitle[lang],
      videos: [],
    }),
    slice('at_home_gallery', { title: gallery.title[lang], photos: [] }),
    slice('at_home_platform', {
      title: platform.title[lang],
      intro: platform.intro[lang],
      sections: platform.sections.map((s) => ({ title: s.title[lang], body: s.body[lang] })),
      note_title: platform.noteTitle[lang],
      note_body: platform.noteBody[lang],
    }),
    slice('at_home_achievements', {
      title: achievements.title[lang],
      robocup_title: achievements.robocupTitle[lang],
      robocup: achievements.robocup.map((r) => ({ year: r.year, text: r.text[lang] })),
      tournaments_title: achievements.tournamentsTitle[lang],
      tournaments: achievements.tournaments.map((r) => ({ year: r.year, text: r.text[lang] })),
      history_label: achievements.historyLabel[lang],
      history_link: web(`${SITE}/${lang}/award`, false),
      publications_title: achievements.publicationsTitle[lang],
      publications: achievements.publications.map((p) => ({ title: p.title, meta: p.meta, link: web(p.href), link_label: p.label })),
      all_publications_label: achievements.allPublicationsLabel[lang],
      all_publications_link: web(`${SITE}/${lang}/research`, false),
    }),
    slice('at_home_repos', {
      title: repos.title[lang],
      repos: repos.items.map((r) => ({ name: r.name, link: web(r.href), badge: r.badge[lang], description: r.description[lang], featured: r.featured })),
      packages_title: repos.packagesTitle[lang],
      packages: repos.packages.map((name) => ({ name })),
    }),
    slice('at_home_team', {
      title: team.title[lang],
      roles: team.roles.map((r) => ({ label: r.label[lang], name: r.name, link: web(r.url), email: r.email ?? '' })),
      faculty_title: team.facultyTitle[lang],
      faculty: team.faculty.map((p) => ({ name: p.name, role: role(p.role, lang), link: web(p.url) })),
      co_leader_title: team.coLeaderTitle[lang],
      co_leaders: team.coLeaders.map((p) => ({ name: p.name, role: role(p.role, lang), link: web(p.url) })),
      members_title: team.membersTitle[lang],
      members: team.memberGroups.flatMap((g) => g.members.map((p) => ({ area: g.area[lang], name: p.name, role: role(p.role, lang), link: web(p.url) }))),
      contact_label: team.contactLabel[lang],
      contact_emails: team.contactEmails.map((email) => ({ email })),
    }),
  ];
}

/** The whole `athome` document for one locale. */
export function atHomeDocument(lang: AtHomeLocale) {
  return {
    type: 'athome',
    uid: 'athome',
    lang,
    data: {
      slices: atHomeSlices(lang),
      meta_title: seo.title[lang],
      meta_description: seo.description[lang],
      meta_image: {},
    },
  };
}
