'use client';

import { useState } from 'react';
import { isFilled, type Content } from '@prismicio/client';
import { PrismicNextImage } from '@prismicio/next';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import { A11y, Keyboard, Navigation, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { AtHomeSection } from '../Section';

/** Photo slider (arrows, keyboard, swipe, counter) with a thumbnail strip. Hidden when there are no photos. */
export function RobotGallery({ id, data }: { id: string; data: Content.AtHomeGallerySliceDefaultPrimary }) {
  const photos = data.photos.filter((p) => isFilled.image(p.image));
  const [thumbs, setThumbs] = useState<SwiperType | null>(null);
  const [index, setIndex] = useState(0);
  if (photos.length === 0) return null;

  return (
    <AtHomeSection id={id} title={data.title} muted>
      <Swiper
        modules={[Navigation, Thumbs, Keyboard, A11y]}
        navigation
        keyboard={{ enabled: true }}
        thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }}
        onSlideChange={(s) => setIndex(s.activeIndex)}
        spaceBetween={16}
        className="w-full overflow-hidden rounded-2xl bg-slate-900"
      >
        {photos.map((p, i) => (
          <SwiperSlide key={i}>
            <figure className="relative">
              <PrismicNextImage field={p.image} className="aspect-video w-full object-contain" sizes="(min-width: 1024px) 1024px, 100vw" />
              <figcaption className="absolute inset-x-0 bottom-0 flex justify-between gap-3 bg-slate-900/80 px-5 py-3 text-sm text-white">
                <span>{p.caption || p.image.alt}</span>
                <span className="flex-none text-slate-300">
                  {i + 1} / {photos.length}
                </span>
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>

      {photos.length > 1 && (
        <Swiper modules={[Thumbs]} onSwiper={setThumbs} watchSlidesProgress slidesPerView="auto" spaceBetween={10} className="w-full">
          {photos.map((p, i) => (
            <SwiperSlide key={i} className="!w-28 cursor-pointer">
              <PrismicNextImage
                field={p.image}
                alt=""
                className={`aspect-[4/3] w-full rounded-lg object-cover ${i === index ? 'ring-4 ring-blue-900 dark:ring-blue-500' : 'opacity-70'}`}
                sizes="112px"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </AtHomeSection>
  );
}
