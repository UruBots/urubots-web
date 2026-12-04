import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SliceZone } from '@prismicio/react';
import { createClient } from '@/prismicio';
import { components } from '@/slices';
import Layout from '@/components/Layout';
import { getLocales } from '@/lib/getLocales';
import { getMenuItems } from '@/components/Utils/MenuItems';
import { LOCALES } from '@/lib/locales';
import { sectionNav } from '@/lib/athome';
import { AtHomeSectionNav } from '@/components/AtHome/SectionNav';

export const dynamicParams = false;

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  const page = await createClient()
    .getByUID('athome', 'athome', { lang })
    .catch(() => notFound());
  return {
    title: page.data.meta_title || 'RoboCup@Home OPL 2027 — UruBots',
    description: page.data.meta_description || undefined,
    openGraph: page.data.meta_image?.url ? { images: [page.data.meta_image.url] } : undefined,
  };
}

export default async function Page({ params }: Params) {
  const { lang } = await params;
  const client = createClient();
  const page = await client.getByUID('athome', 'athome', { lang }).catch(() => notFound());
  const locales = await getLocales(page, client);
  const navigation = getMenuItems(lang);

  const slices = page.data.slices;
  const hero = slices.filter((s) => s.slice_type === 'at_home_hero');
  const sections = slices.filter((s) => s.slice_type !== 'at_home_hero');

  return (
    <Layout locales={locales} navigation={navigation}>
      <SliceZone slices={hero} components={components} />
      <AtHomeSectionNav label="RoboCup@Home" links={sectionNav(sections)} />
      <SliceZone slices={sections} components={components} />
    </Layout>
  );
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}
