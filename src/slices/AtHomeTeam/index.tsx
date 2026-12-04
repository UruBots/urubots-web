import { FC } from 'react';
import { Content } from '@prismicio/client';
import { SliceComponentProps } from '@prismicio/react';
import { TeamRoles } from '@/components/AtHome/TeamRoles';
import { ATHOME_ANCHORS } from '@/lib/athome';

export type AtHomeTeamProps = SliceComponentProps<Content.AtHomeTeamSlice>;

const AtHomeTeam: FC<AtHomeTeamProps> = ({ slice }) => (
  <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
    <TeamRoles id={ATHOME_ANCHORS.at_home_team} data={slice.primary} />
  </div>
);

export default AtHomeTeam;
