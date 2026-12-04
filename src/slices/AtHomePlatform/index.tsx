import { FC } from 'react';
import { Content } from '@prismicio/client';
import { SliceComponentProps } from '@prismicio/react';
import { PlatformSummary } from '@/components/AtHome/PlatformSummary';
import { ATHOME_ANCHORS } from '@/lib/athome';

export type AtHomePlatformProps = SliceComponentProps<Content.AtHomePlatformSlice>;

const AtHomePlatform: FC<AtHomePlatformProps> = ({ slice }) => (
  <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
    <PlatformSummary id={ATHOME_ANCHORS.at_home_platform} data={slice.primary} />
  </div>
);

export default AtHomePlatform;
