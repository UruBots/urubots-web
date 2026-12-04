// Creates the `athome` document (RoboCup@Home OPL 2027 page) in the 3 locales, linked as translations of each other.
// Documents go to the migration release as drafts: review and publish them in Prismic ("Migration Releases").
// Run `prismic push` first so the `athome` custom type and the `at_home_*` slices exist in the repository.
// Locales that already have an `athome` document are skipped, so photos/videos added by the team are never overwritten;
// pass --force to replace their content with the seed.
//
//   node --experimental-strip-types --no-warnings scripts/seed/import-athome.ts          # dry run (public API)
//   PRISMIC_WRITE_TOKEN=... node --experimental-strip-types --no-warnings scripts/seed/import-athome.ts --apply
import { readFileSync } from 'node:fs';
import * as prismic from '@prismicio/client';
import { LOCALES, type AtHomeLocale } from './athome.seed.ts';
import { atHomeDocument } from './toAtHome.ts';

const apply = process.argv.includes('--apply');
const force = process.argv.includes('--force');
const { repositoryName } = JSON.parse(readFileSync(new URL('../../prismic.config.json', import.meta.url), 'utf8'));
const writeToken = process.env.PRISMIC_WRITE_TOKEN;
if (apply && !writeToken) throw new Error('PRISMIC_WRITE_TOKEN is required with --apply');

const reader = prismic.createClient(repositoryName);
const repository = await reader.getRepository();
const master = (repository.languages.find((l: any) => l.is_master)?.id ?? 'es-ar') as AtHomeLocale;
const existing = await reader.dangerouslyGetAll({ filters: [prismic.filter.at('document.type', 'athome')], lang: '*' }).catch(() => []);
const byLang = new Map(existing.map((d) => [d.lang, d]));

// Master language first, so the other locales can point to it.
const order = [master, ...LOCALES.filter((l) => l !== master)];
for (const lang of order) {
  const doc = byLang.get(lang);
  console.log(`${lang}${lang === master ? ' (master)' : ''}: ${doc ? (force ? 'exists, will be replaced (--force)' : 'exists, skipped') : 'will be created'}`);
}
if (!apply) {
  console.log('Dry run, nothing sent.');
  process.exit(0);
}

const client = prismic.createWriteClient(repositoryName, { writeToken: writeToken! });
const migration = prismic.createMigration();
let masterDoc: any = byLang.get(master);
for (const lang of order) {
  const seed = atHomeDocument(lang);
  const doc = byLang.get(lang);
  if (doc) {
    if (force) migration.updateDocument({ ...(doc as any), data: seed.data });
    continue;
  }
  const created = migration.createDocument(seed as any, `RoboCup@Home (${lang})`, lang === master || !masterDoc ? undefined : { masterLanguageDocument: masterDoc });
  if (lang === master) masterDoc = created;
}
await client.migrate(migration);
console.log('Done. Review and publish the migration release in Prismic.');
