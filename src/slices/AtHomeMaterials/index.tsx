import { FC } from 'react';
import { Content } from '@prismicio/client';
import { SliceComponentProps } from '@prismicio/react';
import { QualificationMaterials } from '@/components/AtHome/QualificationMaterials';
import { ATHOME_ANCHORS } from '@/lib/athome';

export type AtHomeMaterialsProps = SliceComponentProps<Content.AtHomeMaterialsSlice>;

const AtHomeMaterials: FC<AtHomeMaterialsProps> = ({ slice }) => (
  <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
    <QualificationMaterials id={ATHOME_ANCHORS.at_home_materials} data={slice.primary} />
  </div>
);

export default AtHomeMaterials;
