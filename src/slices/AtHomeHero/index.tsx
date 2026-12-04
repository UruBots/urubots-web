import { FC } from 'react';
import { Content } from '@prismicio/client';
import { SliceComponentProps } from '@prismicio/react';
import { AtHomeHero as Hero } from '@/components/AtHome/Hero';

export type AtHomeHeroProps = SliceComponentProps<Content.AtHomeHeroSlice>;

const AtHomeHero: FC<AtHomeHeroProps> = ({ slice }) => (
  <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
    <Hero data={slice.primary} />
  </div>
);

export default AtHomeHero;
