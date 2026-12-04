import type { Content } from '@prismicio/client';
import { AtHomeSection, cardClass } from '../Section';

export function PlatformSummary({ id, data }: { id: string; data: Content.AtHomePlatformSliceDefaultPrimary }) {
  const sections = data.sections.filter((s) => s.title || s.body);
  return (
    <AtHomeSection id={id} title={data.title}>
      {data.intro && <p className="text-gray-700 dark:text-gray-300">{data.intro}</p>}
      {sections.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {sections.map((s, i) => (
            <div key={i} className={cardClass}>
              {s.title && <h3 className="mb-2 text-lg font-bold text-black dark:text-white">{s.title}</h3>}
              {s.body && <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{s.body}</p>}
            </div>
          ))}
        </div>
      )}
      {data.note_body && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-700/60 dark:bg-amber-900/20">
          {data.note_title && <h3 className="mb-2 text-lg font-bold text-amber-900 dark:text-amber-200">{data.note_title}</h3>}
          <p className="text-sm leading-relaxed text-amber-900 dark:text-amber-100">{data.note_body}</p>
        </div>
      )}
    </AtHomeSection>
  );
}
