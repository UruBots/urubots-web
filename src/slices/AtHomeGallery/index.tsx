import { FC } from 'react';
import { Content } from '@prismicio/client';
import { SliceComponentProps } from '@prismicio/react';
import { RobotGallery } from '@/components/AtHome/RobotGallery';
import { ATHOME_ANCHORS } from '@/lib/athome';

export type AtHomeGalleryProps = SliceComponentProps<Content.AtHomeGallerySlice>;

const AtHomeGallery: FC<AtHomeGalleryProps> = ({ slice }) => (
  <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
    <RobotGallery id={ATHOME_ANCHORS.at_home_gallery} data={slice.primary} />
  </div>
);

export default AtHomeGallery;
