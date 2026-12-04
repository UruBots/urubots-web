import { isFilled } from '@prismicio/client';
import { PrismicNextImage } from '@prismicio/next';
import type { Content } from '@prismicio/client';

export function AtHomeHero({ data }: { data: Content.AtHomeHeroSliceDefaultPrimary }) {
  return (
    <section className="bg-white px-4 pt-32 pb-4 dark:bg-gray-900">
      <div className="container mx-auto max-w-5xl overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 text-white sm:px-10">
        <div className="flex flex-wrap items-center gap-10">
          <div className="flex flex-[999_1_480px] flex-col gap-4">
            {data.eyebrow && <p className="text-sm font-bold uppercase tracking-widest text-blue-300">{data.eyebrow}</p>}
            {data.title && <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">{data.title}</h1>}
            {data.description && <p className="max-w-2xl text-lg leading-relaxed text-slate-300">{data.description}</p>}
            {data.event && <p className="text-sm text-slate-400">{data.event}</p>}
          </div>
          {isFilled.image(data.image) && (
            <div className="flex-[1_1_260px]">
              <PrismicNextImage field={data.image} className="max-h-96 w-full rounded-2xl object-cover" sizes="(min-width: 768px) 320px, 100vw" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
