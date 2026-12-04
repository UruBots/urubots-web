import { isFilled, type Content } from '@prismicio/client';
import { PrismicNextLink } from '@prismicio/next';
import { AtHomeSection } from '../Section';

export function OpenSourceRepos({ id, data }: { id: string; data: Content.AtHomeReposSliceDefaultPrimary }) {
  const repos = data.repos.filter((r) => r.name);
  const packages = data.packages.filter((p) => p.name);

  return (
    <AtHomeSection id={id} title={data.title}>
      {repos.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {repos.map((r, i) => (
            <div
              key={i}
              className={`flex flex-col gap-2 rounded-2xl bg-white p-5 dark:bg-gray-900 ${
                r.featured ? 'border-2 border-blue-900 dark:border-blue-500 md:col-span-2' : 'border border-gray-200 dark:border-gray-700'
              }`}
            >
              {r.badge && <p className="text-xs font-bold uppercase tracking-widest text-blue-900 dark:text-blue-400">{r.badge}</p>}
              {isFilled.link(r.link) ? (
                <PrismicNextLink field={r.link} className="font-mono text-lg font-bold text-blue-900 hover:underline dark:text-blue-300">
                  {r.name}
                </PrismicNextLink>
              ) : (
                <p className="font-mono text-lg font-bold text-black dark:text-white">{r.name}</p>
              )}
              {r.description && <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{r.description}</p>}
            </div>
          ))}
        </div>
      )}
      {packages.length > 0 && (
        <div>
          {data.packages_title && <p className="mb-3 font-semibold text-black dark:text-white">{data.packages_title}</p>}
          <ul className="flex flex-wrap gap-2">
            {packages.map((p) => (
              <li key={p.name} className="rounded-lg bg-blue-100 px-3 py-1 font-mono text-sm text-blue-900 dark:bg-blue-900/50 dark:text-blue-200">
                {p.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </AtHomeSection>
  );
}
