import { isFilled, type Content, type LinkField } from '@prismicio/client';
import { PrismicNextLink } from '@prismicio/next';
import { groupByArea } from '@/lib/athome';
import { AtHomeSection, cardClass } from '../Section';

const link = 'font-semibold text-blue-900 hover:underline dark:text-blue-400';
const label = 'text-xs font-bold uppercase tracking-widest';

function Name({ name, field, className = link }: { name: string | null; field: LinkField; className?: string }) {
  return isFilled.link(field) ? (
    <PrismicNextLink field={field} className={className}>
      {name}
    </PrismicNextLink>
  ) : (
    <span className="font-semibold text-black dark:text-white">{name}</span>
  );
}

function PeopleCard({ title, people }: { title: string | null; people: { name: string | null; role: string | null; link: LinkField }[] }) {
  const list = people.filter((p) => p.name);
  if (list.length === 0) return null;
  return (
    <div className={`${cardClass} flex flex-col gap-3`}>
      {title && <h3 className="font-bold text-black dark:text-white">{title}</h3>}
      <ul className="flex flex-col gap-2 text-sm">
        {list.map((p, i) => (
          <li key={i}>
            <Name name={p.name} field={p.link} />
            {p.role && <span className="text-gray-500 dark:text-gray-400"> — {p.role}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TeamRoles({ id, data }: { id: string; data: Content.AtHomeTeamSliceDefaultPrimary }) {
  const roles = data.roles.filter((r) => r.label && r.name);
  const groups = groupByArea(data.members);
  const emails = data.contact_emails.map((e) => e.email).filter(Boolean);

  return (
    <AtHomeSection id={id} title={data.title} muted>
      {roles.length > 0 && (
        <dl className="grid gap-4 sm:grid-cols-3">
          {roles.map((r, i) => (
            <div key={i} className={`${cardClass} flex flex-col gap-1`}>
              <dt className={`${label} text-gray-500 dark:text-gray-400`}>{r.label}</dt>
              <dd className="text-lg">
                <Name name={r.name} field={r.link} className={`${link} text-lg`} />
              </dd>
              {r.email && (
                <dd>
                  <a className="text-sm text-blue-900 hover:underline dark:text-blue-400" href={`mailto:${r.email}`}>
                    {r.email}
                  </a>
                </dd>
              )}
            </div>
          ))}
        </dl>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <PeopleCard title={data.faculty_title} people={data.faculty} />
        <PeopleCard title={data.co_leader_title} people={data.co_leaders} />
      </div>

      {groups.length > 0 && (
        <div className="flex flex-col gap-4">
          {data.members_title && <h3 className="text-xl font-bold text-black dark:text-white">{data.members_title}</h3>}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((g) => (
              <div key={g.area} className={`${cardClass} flex flex-col gap-2`}>
                {g.area && <p className={`${label} text-blue-900 dark:text-blue-400`}>{g.area}</p>}
                <ul className="flex flex-col gap-2 text-sm">
                  {g.members.map((m, i) => (
                    <li key={i}>
                      <Name name={m.name} field={m.link} />
                      {m.role && <span className="block text-xs text-gray-500 dark:text-gray-400">{m.role}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {emails.length > 0 && (
        <p className="text-sm text-gray-700 dark:text-gray-300">
          {data.contact_label && <>{data.contact_label} </>}
          {emails.map((e, i) => (
            <span key={e}>
              {i > 0 && ' · '}
              <a className="text-blue-900 hover:underline dark:text-blue-400" href={`mailto:${e}`}>
                {e}
              </a>
            </span>
          ))}
        </p>
      )}
    </AtHomeSection>
  );
}
