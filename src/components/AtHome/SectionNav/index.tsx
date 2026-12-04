/** Sticky in-page navigation to the RoboCup@Home sections, below the site header. */
export function AtHomeSectionNav({ links, label }: { links: { id: string; label: string }[]; label: string }) {
  if (links.length < 2) return null;
  return (
    <nav aria-label={label} className="sticky top-20 z-40 border-b border-gray-200 bg-white/95 backdrop-blur dark:border-gray-700 dark:bg-gray-900/95">
      <ul className="container mx-auto flex max-w-5xl flex-wrap gap-x-6 gap-y-1 px-4 py-3 text-sm font-semibold">
        {links.map((l) => (
          <li key={l.id}>
            <a href={`#${l.id}`} className="inline-block py-1 text-blue-900 hover:underline dark:text-blue-400">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
