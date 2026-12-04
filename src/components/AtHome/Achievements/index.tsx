import { isFilled, type Content } from '@prismicio/client';
import { PrismicNextLink } from '@prismicio/next';
import { AtHomeSection, cardClass } from '../Section';

type YearItem = { year: string | null; text: string | null };

function YearList({ title, items }: { title: string | null; items: YearItem[] }) {
  return (
    <>
      {title && <h3 className="text-lg font-bold text-black dark:text-white">{title}</h3>}
      <ul className="flex flex-col gap-3">
        {items.map((r, i) => (
          <li key={i} className="flex gap-4">
            <span className="min-w-[3.25rem] text-xl font-extrabold text-blue-900 dark:text-blue-400">{r.year}</span>
            <span className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{r.text}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

const textLink = 'text-sm font-semibold text-blue-900 hover:underline dark:text-blue-400';

export function Achievements({ id, data }: { id: string; data: Content.AtHomeAchievementsSliceDefaultPrimary }) {
  const robocup = data.robocup.filter((r) => r.text);
  const tournaments = data.tournaments.filter((r) => r.text);
  const pubs = data.publications.filter((p) => p.title);

  return (
    <AtHomeSection id={id} title={data.title} muted>
      <div className="grid gap-4 md:grid-cols-2">
        {robocup.length > 0 && (
          <div className={`${cardClass} flex flex-col gap-4`}>
            <YearList title={data.robocup_title} items={robocup} />
          </div>
        )}
        {tournaments.length > 0 && (
          <div className={`${cardClass} flex flex-col gap-4`}>
            <YearList title={data.tournaments_title} items={tournaments} />
            {isFilled.link(data.history_link) && data.history_label && (
              <PrismicNextLink field={data.history_link} className={textLink}>
                {data.history_label} →
              </PrismicNextLink>
            )}
          </div>
        )}
      </div>

      {pubs.length > 0 && (
        <div className={`${cardClass} flex flex-col`}>
          {data.publications_title && <h3 className="mb-2 text-lg font-bold text-black dark:text-white">{data.publications_title}</h3>}
          <ul>
            {pubs.map((p, i) => (
              <li key={i} className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 py-4 dark:border-gray-800">
                <div className="flex min-w-0 flex-[999_1_380px] flex-col gap-1">
                  <p className="font-semibold leading-snug text-black dark:text-white">{p.title}</p>
                  {p.meta && <p className="text-sm text-gray-500 dark:text-gray-400">{p.meta}</p>}
                </div>
                {isFilled.link(p.link) && (
                  <PrismicNextLink
                    field={p.link}
                    className="inline-flex min-h-[44px] items-center rounded-lg bg-blue-50 px-4 text-sm font-semibold text-blue-900 hover:bg-blue-100 dark:bg-blue-900/40 dark:text-blue-200"
                  >
                    {p.link_label || 'PDF'}
                  </PrismicNextLink>
                )}
              </li>
            ))}
          </ul>
          {isFilled.link(data.all_publications_link) && data.all_publications_label && (
            <PrismicNextLink field={data.all_publications_link} className={`${textLink} mt-2`}>
              {data.all_publications_label} →
            </PrismicNextLink>
          )}
        </div>
      )}
    </AtHomeSection>
  );
}
