import { isFilled, type Content } from '@prismicio/client';
import { PrismicNextLink } from '@prismicio/next';
import { youtubeEmbedUrl } from '@/lib/youtube';
import { AtHomeSection } from '../Section';
import { VideoPlayer, type AtHomeVideo } from '../VideoPlayer';

const btn = 'flex min-h-[44px] items-center justify-between gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition';
const primary = `${btn} bg-blue-900 text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500`;
const secondary = `${btn} bg-blue-50 text-blue-900 hover:bg-blue-100 dark:bg-blue-900/40 dark:text-blue-200 dark:hover:bg-blue-900/60`;

export function QualificationMaterials({ id, data }: { id: string; data: Content.AtHomeMaterialsSliceDefaultPrimary }) {
  // Buttons without a link (e.g. the TDP before it is uploaded) are hidden.
  const buttons = data.buttons.filter((b) => b.label && isFilled.link(b.link));
  const videos: AtHomeVideo[] = data.videos.flatMap((v) => {
    const embedUrl = isFilled.embed(v.video) ? youtubeEmbedUrl(v.video.embed_url) : null;
    if (!embedUrl) return [];
    return [{
      embedUrl,
      thumbnail: (v.video.thumbnail_url as string | undefined) ?? null,
      title: v.title || (v.video.title as string | undefined) || 'Video',
      description: v.description,
    }];
  });

  return (
    <AtHomeSection id={id} title={data.title}>
      {buttons.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[...buttons.filter((b) => b.primary), ...buttons.filter((b) => !b.primary)].map((b, i) => (
            <PrismicNextLink key={i} field={b.link} className={b.primary ? primary : secondary}>
              {b.label}
              <span aria-hidden="true">→</span>
            </PrismicNextLink>
          ))}
        </div>
      )}
      <VideoPlayer videos={videos} listTitle={data.videos_title} />
    </AtHomeSection>
  );
}
