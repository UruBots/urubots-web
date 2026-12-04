import { FC } from 'react';
import { Content } from '@prismicio/client';
import { SliceComponentProps } from '@prismicio/react';
import { Achievements } from '@/components/AtHome/Achievements';
import { ATHOME_ANCHORS } from '@/lib/athome';

export type AtHomeAchievementsProps = SliceComponentProps<Content.AtHomeAchievementsSlice>;

const AtHomeAchievements: FC<AtHomeAchievementsProps> = ({ slice }) => (
  <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
    <Achievements id={ATHOME_ANCHORS.at_home_achievements} data={slice.primary} />
  </div>
);

export default AtHomeAchievements;
