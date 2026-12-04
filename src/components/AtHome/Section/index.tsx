import type { ReactNode } from 'react';

/** Full-width band with the RoboCup@Home section heading. `muted` alternates the background. */
export function AtHomeSection({ id, title, muted = false, children }: { id: string; title: string | null; muted?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-40 py-16 ${muted ? 'bg-gray-50 dark:bg-gray-800/40' : 'bg-white dark:bg-gray-900'}`}>
      <div className="container mx-auto flex max-w-5xl flex-col gap-6 px-4">
        {title && (
          <div>
            <h2 className="text-3xl font-extrabold text-black dark:text-white">{title}</h2>
            <div className="mt-3 h-1 w-16 rounded bg-blue-900 dark:bg-blue-500" />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export const cardClass = 'rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900';
