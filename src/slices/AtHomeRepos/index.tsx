import { FC } from 'react';
import { Content } from '@prismicio/client';
import { SliceComponentProps } from '@prismicio/react';
import { OpenSourceRepos } from '@/components/AtHome/OpenSourceRepos';
import { ATHOME_ANCHORS } from '@/lib/athome';

export type AtHomeReposProps = SliceComponentProps<Content.AtHomeReposSlice>;

const AtHomeRepos: FC<AtHomeReposProps> = ({ slice }) => (
  <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
    <OpenSourceRepos id={ATHOME_ANCHORS.at_home_repos} data={slice.primary} />
  </div>
);

export default AtHomeRepos;
