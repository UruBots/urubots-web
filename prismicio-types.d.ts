import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

type AboutDocumentDataSlicesSlice = AboutSlice | InternalHeroSlice

/**
 * Content for about documents
 */
interface AboutDocumentData {
	/**
	 * Slice Zone field in *about*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<AboutDocumentDataSlicesSlice>;/**
	 * Meta Description field in *about*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: about.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *about*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Meta Title field in *about*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: about.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
}

/**
 * about document from Prismic
 *
 * - **API ID**: `about`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AboutDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<AboutDocumentData>, "about", Lang>;

type AthomeDocumentDataSlicesSlice = AtHomeHeroSlice | AtHomeMaterialsSlice | AtHomeGallerySlice | AtHomePlatformSlice | AtHomeAchievementsSlice | AtHomeReposSlice | AtHomeTeamSlice

/**
 * Content for RoboCup@Home documents
 */
interface AthomeDocumentData {
	/**
	 * Slice Zone field in *RoboCup@Home*
	 *
	 * - **API ID Path**: athome.slices[]
	 * - **Tab**: Main
	 */
	slices: prismic.SliceZone<AthomeDocumentDataSlicesSlice>;/**
	 * Meta Title field in *RoboCup@Home*
	 *
	 * - **API ID Path**: athome.meta_title
	 * - **Tab**: SEO & Metadata
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *RoboCup@Home*
	 *
	 * - **API ID Path**: athome.meta_description
	 * - **Tab**: SEO & Metadata
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *RoboCup@Home*
	 *
	 * - **API ID Path**: athome.meta_image
	 * - **Tab**: SEO & Metadata
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * RoboCup@Home document from Prismic
 *
 * - **API ID**: `athome`
 * - **Repeatable**: `true`
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AthomeDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<AthomeDocumentData>, "athome", Lang>;

type AwardDocumentDataSlicesSlice = SectionImageRightSlice | SectionImageLeftSlice | HeroSlice | TrophiesSlice

/**
 * Content for award documents
 */
interface AwardDocumentData {
	/**
	 * Slice Zone field in *award*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: award.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<AwardDocumentDataSlicesSlice>;/**
	 * Meta Description field in *award*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: award.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *award*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: award.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Meta Title field in *award*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: award.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
}

/**
 * award document from Prismic
 *
 * - **API ID**: `award`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AwardDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<AwardDocumentData>, "award", Lang>;

type BlogDocumentDataSlicesSlice = BlogListSlice

/**
 * Content for blog documents
 */
interface BlogDocumentData {
	/**
	 * Slice Zone field in *blog*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blog.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<BlogDocumentDataSlicesSlice>;/**
	 * Meta Description field in *blog*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: blog.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *blog*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blog.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Meta Title field in *blog*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: blog.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
}

/**
 * blog document from Prismic
 *
 * - **API ID**: `blog`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type BlogDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<BlogDocumentData>, "blog", Lang>;

type BlogpostDocumentDataSlicesSlice = BlogPostSlice

/**
 * Content for blogpost documents
 */
interface BlogpostDocumentData {
	/**
	 * title field in *blogpost*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blogpost.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * paragraph field in *blogpost*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blogpost.paragraph
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	paragraph: prismic.RichTextField;
	
	/**
	 * content field in *blogpost*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blogpost.content
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * image field in *blogpost*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blogpost.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Slice Zone field in *blogpost*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blogpost.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<BlogpostDocumentDataSlicesSlice>;
	
	/**
	 * Post kind field in *blogpost*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: news
	 * - **API ID Path**: blogpost.post_kind
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	post_kind: prismic.SelectField<"news" | "press", "filled">;
	
	/**
	 * Source name (outlet) field in *blogpost*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blogpost.source_name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	source_name: prismic.KeyTextField;
	
	/**
	 * Source link (original article/audio) field in *blogpost*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blogpost.source_url
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	source_url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Source button text field in *blogpost*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blogpost.source_label
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	source_label: prismic.KeyTextField;
	
	/**
	 * Publication date (real date of the piece) field in *blogpost*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blogpost.publication_date
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	publication_date: prismic.DateField;
	
	/**
	 * Video link (YouTube) field in *blogpost*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blogpost.video_url
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	video_url: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;/**
	 * Meta Title field in *blogpost*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: blogpost.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *blogpost*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: blogpost.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *blogpost*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blogpost.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * blogpost document from Prismic
 *
 * - **API ID**: `blogpost`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type BlogpostDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<BlogpostDocumentData>, "blogpost", Lang>;

type CompetitionDocumentDataSlicesSlice = InternalHeroSlice

/**
 * Content for competition documents
 */
interface CompetitionDocumentData {
	/**
	 * Slice Zone field in *competition*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: competition.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<CompetitionDocumentDataSlicesSlice>;/**
	 * Meta Title field in *competition*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: competition.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *competition*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: competition.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *competition*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: competition.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * competition document from Prismic
 *
 * - **API ID**: `competition`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type CompetitionDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<CompetitionDocumentData>, "competition", Lang>;

type ContactDocumentDataSlicesSlice = ContactSlice

/**
 * Content for contact documents
 */
interface ContactDocumentData {
	/**
	 * Slice Zone field in *contact*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ContactDocumentDataSlicesSlice>;/**
	 * Meta Description field in *contact*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: contact.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *contact*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Meta Title field in *contact*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: contact.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
}

/**
 * contact document from Prismic
 *
 * - **API ID**: `contact`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ContactDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ContactDocumentData>, "contact", Lang>;

type DonationsDocumentDataSlicesSlice = InternalHeroSlice | DonationsContentSlice

/**
 * Content for Donations documents
 */
interface DonationsDocumentData {
	/**
	 * Title field in *Donations*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: donations.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Donations*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: donations.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<DonationsDocumentDataSlicesSlice>;/**
	 * Meta Description field in *Donations*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: donations.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Donations*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: donations.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Meta Title field in *Donations*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: donations.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
}

/**
 * Donations document from Prismic
 *
 * - **API ID**: `donations`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type DonationsDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<DonationsDocumentData>, "donations", Lang>;

type GalleryDocumentDataSlicesSlice = never

/**
 * Content for gallery documents
 */
interface GalleryDocumentData {
	/**
	 * Slice Zone field in *gallery*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: gallery.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<GalleryDocumentDataSlicesSlice>;/**
	 * Meta Description field in *gallery*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: gallery.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *gallery*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: gallery.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Meta Title field in *gallery*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: gallery.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
}

/**
 * gallery document from Prismic
 *
 * - **API ID**: `gallery`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type GalleryDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<GalleryDocumentData>, "gallery", Lang>;

type HomepageDocumentDataSlicesSlice = LandingSlice | HeroSlice | BlogSlice

/**
 * Content for homepage documents
 */
interface HomepageDocumentData {
	/**
	 * Slice Zone field in *homepage*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HomepageDocumentDataSlicesSlice>;/**
	 * Meta Description field in *homepage*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: homepage.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *homepage*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Meta Title field in *homepage*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: homepage.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
}

/**
 * homepage document from Prismic
 *
 * - **API ID**: `homepage`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomepageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<HomepageDocumentData>, "homepage", Lang>;

interface MenuDocumentData {}

/**
 * menu document from Prismic
 *
 * - **API ID**: `menu`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type MenuDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<MenuDocumentData>, "menu", Lang>;

/**
 * Content for Publication documents
 */
interface PublicationDocumentData {
	/**
	 * Kind field in *Publication*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: paper
	 * - **API ID Path**: publication.kind
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	kind: prismic.SelectField<"paper" | "tdp", "filled">;
	
	/**
	 * Year field in *Publication*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publication.year
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	year: prismic.NumberField;
	
	/**
	 * Authors (separated by ;) field in *Publication*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publication.authors
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	authors: prismic.KeyTextField;
	
	/**
	 * Venue field in *Publication*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publication.venue
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	venue: prismic.KeyTextField;
	
	/**
	 * Status field in *Publication*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: preprint
	 * - **API ID Path**: publication.status
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	status: prismic.SelectField<"published" | "accepted" | "preprint", "filled">;
	
	/**
	 * Summary (one line) field in *Publication*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publication.summary
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	summary: prismic.KeyTextField;
	
	/**
	 * arXiv ID field in *Publication*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publication.arxiv
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	arxiv: prismic.KeyTextField;
	
	/**
	 * DOI link field in *Publication*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publication.doi
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	doi: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * PDF link field in *Publication*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publication.pdf
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	pdf: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * BibTeX key field in *Publication*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publication.bibtex_key
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	bibtex_key: prismic.KeyTextField;
	
	/**
	 * Title field in *Publication*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: publication.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
}

/**
 * Publication document from Prismic
 *
 * - **API ID**: `publication`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PublicationDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PublicationDocumentData>, "publication", Lang>;

type ResearchDocumentDataSlicesSlice = InternalHeroSlice | ResearchPublicationsSlice

/**
 * Content for Research documents
 */
interface ResearchDocumentData {
	/**
	 * Title field in *Research*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: research.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Slice Zone field in *Research*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: research.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ResearchDocumentDataSlicesSlice>;/**
	 * Meta Description field in *Research*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: research.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Research*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: research.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Meta Title field in *Research*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: research.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
}

/**
 * Research document from Prismic
 *
 * - **API ID**: `research`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ResearchDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ResearchDocumentData>, "research", Lang>;

/**
 * Item in *tabs → mission*
 */
export interface TabsDocumentDataMissionItem {
	/**
	 * image field in *tabs → mission*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tabs.mission[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * title field in *tabs → mission*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tabs.mission[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * content field in *tabs → mission*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tabs.mission[].content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Item in *tabs → objetives*
 */
export interface TabsDocumentDataAboutItem {
	/**
	 * image field in *tabs → objetives*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tabs.about[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * title field in *tabs → objetives*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tabs.about[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * content field in *tabs → objetives*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tabs.about[].content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Item in *tabs → projects*
 */
export interface TabsDocumentDataProjectsItem {
	/**
	 * image field in *tabs → projects*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tabs.projects[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * title field in *tabs → projects*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tabs.projects[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * content field in *tabs → projects*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tabs.projects[].content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Content for tabs documents
 */
interface TabsDocumentData {
	/**
	 * mission field in *tabs*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tabs.mission[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	mission: prismic.GroupField<Simplify<TabsDocumentDataMissionItem>>;
	
	/**
	 * objetives field in *tabs*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tabs.about[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	about: prismic.GroupField<Simplify<TabsDocumentDataAboutItem>>;
	
	/**
	 * projects field in *tabs*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tabs.projects[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	projects: prismic.GroupField<Simplify<TabsDocumentDataProjectsItem>>;
}

/**
 * tabs document from Prismic
 *
 * - **API ID**: `tabs`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TabsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<TabsDocumentData>, "tabs", Lang>;

type TeamDocumentDataSlicesSlice = TeamSlice

/**
 * Content for team documents
 */
interface TeamDocumentData {
	/**
	 * Slice Zone field in *team*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<TeamDocumentDataSlicesSlice>;/**
	 * Meta Title field in *team*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: team.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *team*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: team.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *team*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * team document from Prismic
 *
 * - **API ID**: `team`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type TeamDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<TeamDocumentData>, "team", Lang>;

type UrucupDocumentDataSlicesSlice = never

/**
 * Content for urucup documents
 */
interface UrucupDocumentData {
	/**
	 * Slice Zone field in *urucup*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: urucup.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<UrucupDocumentDataSlicesSlice>;/**
	 * Meta Description field in *urucup*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: urucup.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *urucup*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: urucup.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
	
	/**
	 * Meta Title field in *urucup*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: urucup.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
}

/**
 * urucup document from Prismic
 *
 * - **API ID**: `urucup`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type UrucupDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<UrucupDocumentData>, "urucup", Lang>;

export type AllDocumentTypes = AboutDocument | AthomeDocument | AwardDocument | BlogDocument | BlogpostDocument | CompetitionDocument | ContactDocument | DonationsDocument | GalleryDocument | HomepageDocument | MenuDocument | PublicationDocument | ResearchDocument | TabsDocument | TeamDocument | UrucupDocument;

/**
 * Primary content in *About → Default → Primary*
 */
export interface AboutSliceDefaultPrimary {
	/**
	 * title field in *About → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * subtitle field in *About → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: about.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
}

/**
 * Default variation for About Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AboutSliceDefault = prismic.SharedSliceVariation<"default", Simplify<AboutSliceDefaultPrimary>, never>;

/**
 * Slice variation for *About*
 */
type AboutSliceVariation = AboutSliceDefault

/**
 * About Shared Slice
 *
 * - **API ID**: `about`
 * - **Description**: About
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AboutSlice = prismic.SharedSlice<"about", AboutSliceVariation>;

/**
 * Primary content in *Blog → Default → Primary*
 */
export interface BlogSliceDefaultPrimary {
	/**
	 * title field in *Blog → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blog.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * subtitle field in *Blog → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blog.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
}

/**
 * Default variation for Blog Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type BlogSliceDefault = prismic.SharedSliceVariation<"default", Simplify<BlogSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Blog*
 */
type BlogSliceVariation = BlogSliceDefault

/**
 * Blog Shared Slice
 *
 * - **API ID**: `blog`
 * - **Description**: Blog
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type BlogSlice = prismic.SharedSlice<"blog", BlogSliceVariation>;

/**
 * Primary content in *BlogList → Default → Primary*
 */
export interface BlogListSliceDefaultPrimary {
	/**
	 * blogList field in *BlogList → Default → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: blog_list.default.primary.bloglist
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	bloglist: prismic.ContentRelationshipField<"blog">;
}

/**
 * Default variation for BlogList Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type BlogListSliceDefault = prismic.SharedSliceVariation<"default", Simplify<BlogListSliceDefaultPrimary>, never>;

/**
 * Slice variation for *BlogList*
 */
type BlogListSliceVariation = BlogListSliceDefault

/**
 * BlogList Shared Slice
 *
 * - **API ID**: `blog_list`
 * - **Description**: BlogList
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type BlogListSlice = prismic.SharedSlice<"blog_list", BlogListSliceVariation>;

/**
 * Default variation for BlogPost Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type BlogPostSliceDefault = prismic.SharedSliceVariation<"default", Record<string, never>, never>;

/**
 * Slice variation for *BlogPost*
 */
type BlogPostSliceVariation = BlogPostSliceDefault

/**
 * BlogPost Shared Slice
 *
 * - **API ID**: `blog_post`
 * - **Description**: BlogPost
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type BlogPostSlice = prismic.SharedSlice<"blog_post", BlogPostSliceVariation>;

/**
 * Default variation for Breadcrumb Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type BreadcrumbSliceDefault = prismic.SharedSliceVariation<"default", Record<string, never>, never>;

/**
 * Slice variation for *Breadcrumb*
 */
type BreadcrumbSliceVariation = BreadcrumbSliceDefault

/**
 * Breadcrumb Shared Slice
 *
 * - **API ID**: `breadcrumb`
 * - **Description**: Breadcrumb
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type BreadcrumbSlice = prismic.SharedSlice<"breadcrumb", BreadcrumbSliceVariation>;

/**
 * Primary content in *Contact → Default → Primary*
 */
export interface ContactSliceDefaultPrimary {
	/**
	 * information_title field in *Contact → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.default.primary.information_title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	information_title: prismic.KeyTextField;
	
	/**
	 * information_subtitle field in *Contact → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.default.primary.information_subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	information_subtitle: prismic.KeyTextField;
	
	/**
	 * information_email field in *Contact → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.default.primary.information_email
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	information_email: prismic.KeyTextField;
	
	/**
	 * information_phone field in *Contact → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.default.primary.information_phone
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	information_phone: prismic.KeyTextField;
	
	/**
	 * information_address field in *Contact → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.default.primary.information_address
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	information_address: prismic.KeyTextField;
	
	/**
	 * contact_title field in *Contact → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.default.primary.contact_title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	contact_title: prismic.KeyTextField;
	
	/**
	 * contact_subtitle field in *Contact → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.default.primary.contact_subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	contact_subtitle: prismic.KeyTextField;
	
	/**
	 * contact_button_text field in *Contact → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: contact.default.primary.contact_button_text
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	contact_button_text: prismic.KeyTextField;
}

/**
 * Default variation for Contact Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ContactSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Contact*
 */
type ContactSliceVariation = ContactSliceDefault

/**
 * Contact Shared Slice
 *
 * - **API ID**: `contact`
 * - **Description**: Contact
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ContactSlice = prismic.SharedSlice<"contact", ContactSliceVariation>;

/**
 * Primary content in *DonationsContent → Default → Primary*
 */
export interface DonationsContentSliceDefaultPrimary {
	/**
	 * Title field in *DonationsContent → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: How to Help
	 * - **API ID Path**: donations_content.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Description field in *DonationsContent → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: Describe how people can help
	 * - **API ID Path**: donations_content.default.primary.description
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Contact Link Text field in *DonationsContent → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Contact Us
	 * - **API ID Path**: donations_content.default.primary.contact_link_text
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	contact_link_text: prismic.KeyTextField;
	
	/**
	 * Contact Link field in *DonationsContent → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: Link to contact page
	 * - **API ID Path**: donations_content.default.primary.contact_link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	contact_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for DonationsContent Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type DonationsContentSliceDefault = prismic.SharedSliceVariation<"default", Simplify<DonationsContentSliceDefaultPrimary>, never>;

/**
 * Slice variation for *DonationsContent*
 */
type DonationsContentSliceVariation = DonationsContentSliceDefault

/**
 * DonationsContent Shared Slice
 *
 * - **API ID**: `donations_content`
 * - **Description**: DonationsContent
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type DonationsContentSlice = prismic.SharedSlice<"donations_content", DonationsContentSliceVariation>;

/**
 * Default variation for Gallery Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type GallerySliceDefault = prismic.SharedSliceVariation<"default", Record<string, never>, never>;

/**
 * Slice variation for *Gallery*
 */
type GallerySliceVariation = GallerySliceDefault

/**
 * Gallery Shared Slice
 *
 * - **API ID**: `gallery`
 * - **Description**: Gallery
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type GallerySlice = prismic.SharedSlice<"gallery", GallerySliceVariation>;

/**
 * Item in *Hero → slider → Primary → images*
 */
export interface HeroSliceSliderPrimaryImagesItem {
	/**
	 * image field in *Hero → slider → Primary → images*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.slider.primary.images[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Primary content in *Hero → Default → Primary*
 */
export interface HeroSliceDefaultPrimary {
	/**
	 * title field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * subtitle field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * image field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * button field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.button
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	button: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for Hero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HeroSliceDefaultPrimary>, never>;

/**
 * Primary content in *Hero → slider → Primary*
 */
export interface HeroSliceSliderPrimary {
	/**
	 * title field in *Hero → slider → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.slider.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * subtitle field in *Hero → slider → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.slider.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * images field in *Hero → slider → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.slider.primary.images[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	images: prismic.GroupField<Simplify<HeroSliceSliderPrimaryImagesItem>>;
	
	/**
	 * button field in *Hero → slider → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.slider.primary.button
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	button: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * slider variation for Hero Slice
 *
 * - **API ID**: `slider`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceSlider = prismic.SharedSliceVariation<"slider", Simplify<HeroSliceSliderPrimary>, never>;

/**
 * Primary content in *Hero → video → Primary*
 */
export interface HeroSliceVideoPrimary {
	/**
	 * title field in *Hero → video → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.video.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * subtitle field in *Hero → video → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.video.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subtitle: prismic.KeyTextField;
	
	/**
	 * video field in *Hero → video → Primary*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.video.primary.video
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	video: prismic.LinkToMediaField<prismic.FieldState, never>;
}

/**
 * video variation for Hero Slice
 *
 * - **API ID**: `video`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceVideo = prismic.SharedSliceVariation<"video", Simplify<HeroSliceVideoPrimary>, never>;

/**
 * internal variation for Hero Slice
 *
 * - **API ID**: `internal`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceInternal = prismic.SharedSliceVariation<"internal", Record<string, never>, never>;

/**
 * Slice variation for *Hero*
 */
type HeroSliceVariation = HeroSliceDefault | HeroSliceSlider | HeroSliceVideo | HeroSliceInternal

/**
 * Hero Shared Slice
 *
 * - **API ID**: `hero`
 * - **Description**: Hero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSlice = prismic.SharedSlice<"hero", HeroSliceVariation>;

/**
 * Primary content in *InternalHero → Default → Primary*
 */
export interface InternalHeroSliceDefaultPrimary {
	/**
	 * title field in *InternalHero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: internal_hero.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * subtitle field in *InternalHero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: internal_hero.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subtitle: prismic.RichTextField;
	
	/**
	 * image field in *InternalHero → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: internal_hero.default.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
}

/**
 * Default variation for InternalHero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type InternalHeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<InternalHeroSliceDefaultPrimary>, never>;

/**
 * Slice variation for *InternalHero*
 */
type InternalHeroSliceVariation = InternalHeroSliceDefault

/**
 * InternalHero Shared Slice
 *
 * - **API ID**: `internal_hero`
 * - **Description**: InternalHero
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type InternalHeroSlice = prismic.SharedSlice<"internal_hero", InternalHeroSliceVariation>;

/**
 * Primary content in *Landing → Default → Primary*
 */
export interface LandingSliceDefaultPrimary {
	/**
	 * title field in *Landing → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * logo field in *Landing → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing.default.primary.logo
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	logo: prismic.ImageField<never>;
	
	/**
	 * social_youtube field in *Landing → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing.default.primary.social_youtube
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	social_youtube: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * social_instagram field in *Landing → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing.default.primary.social_instagram
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	social_instagram: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * social_linkedin field in *Landing → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: landing.default.primary.social_linkedin
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	social_linkedin: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for Landing Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type LandingSliceDefault = prismic.SharedSliceVariation<"default", Simplify<LandingSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Landing*
 */
type LandingSliceVariation = LandingSliceDefault

/**
 * Landing Shared Slice
 *
 * - **API ID**: `landing`
 * - **Description**: Landing
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type LandingSlice = prismic.SharedSlice<"landing", LandingSliceVariation>;

/**
 * Primary content in *ResearchPublications → Default → Primary*
 */
export interface ResearchPublicationsSliceDefaultPrimary {
	/**
	 * Title field in *ResearchPublications → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Research Publications
	 * - **API ID Path**: research_publications.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Filter: All field in *ResearchPublications → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: research_publications.default.primary.filter_all_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	filter_all_label: prismic.KeyTextField;
	
	/**
	 * Filter: Scientific papers field in *ResearchPublications → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: research_publications.default.primary.filter_papers_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	filter_papers_label: prismic.KeyTextField;
	
	/**
	 * Filter: TDPs field in *ResearchPublications → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: research_publications.default.primary.filter_tdps_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	filter_tdps_label: prismic.KeyTextField;
	
	/**
	 * Button: Copy BibTeX field in *ResearchPublications → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: research_publications.default.primary.copy_bibtex_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	copy_bibtex_label: prismic.KeyTextField;
	
	/**
	 * Button: Copied field in *ResearchPublications → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: research_publications.default.primary.copied_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	copied_label: prismic.KeyTextField;
	
	/**
	 * Badge: Accepted field in *ResearchPublications → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: research_publications.default.primary.accepted_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	accepted_label: prismic.KeyTextField;
	
	/**
	 * Badge: Preprint field in *ResearchPublications → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: research_publications.default.primary.preprint_label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	preprint_label: prismic.KeyTextField;
}

/**
 * Primary content in *ResearchPublications → Items*
 */
export interface ResearchPublicationsSliceDefaultItem {
	/**
	 * Publication Title field in *ResearchPublications → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Enter the publication title
	 * - **API ID Path**: research_publications.items[].publication_title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	publication_title: prismic.KeyTextField;
	
	/**
	 * Year field in *ResearchPublications → Items*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: Publication year (e.g., 2025)
	 * - **API ID Path**: research_publications.items[].year
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	year: prismic.NumberField;
	
	/**
	 * Link field in *ResearchPublications → Items*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: Link to arXiv PDF
	 * - **API ID Path**: research_publications.items[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for ResearchPublications Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ResearchPublicationsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ResearchPublicationsSliceDefaultPrimary>, Simplify<ResearchPublicationsSliceDefaultItem>>;

/**
 * Slice variation for *ResearchPublications*
 */
type ResearchPublicationsSliceVariation = ResearchPublicationsSliceDefault

/**
 * ResearchPublications Shared Slice
 *
 * - **API ID**: `research_publications`
 * - **Description**: ResearchPublications
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ResearchPublicationsSlice = prismic.SharedSlice<"research_publications", ResearchPublicationsSliceVariation>;

/**
 * Primary content in *SectionImageLeft → Default → Primary*
 */
export interface SectionImageLeftSliceDefaultPrimary {
	/**
	 * image field in *SectionImageLeft → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section_image_left.default.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * title field in *SectionImageLeft → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section_image_left.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * content field in *SectionImageLeft → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section_image_left.default.primary.content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Default variation for SectionImageLeft Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionImageLeftSliceDefault = prismic.SharedSliceVariation<"default", Simplify<SectionImageLeftSliceDefaultPrimary>, never>;

/**
 * Slice variation for *SectionImageLeft*
 */
type SectionImageLeftSliceVariation = SectionImageLeftSliceDefault

/**
 * SectionImageLeft Shared Slice
 *
 * - **API ID**: `section_image_left`
 * - **Description**: SectionImageLeft
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionImageLeftSlice = prismic.SharedSlice<"section_image_left", SectionImageLeftSliceVariation>;

/**
 * Primary content in *SectionImageRight → Default → Primary*
 */
export interface SectionImageRightSliceDefaultPrimary {
	/**
	 * image field in *SectionImageRight → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section_image_right.default.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * title field in *SectionImageRight → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section_image_right.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * content field in *SectionImageRight → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: section_image_right.default.primary.content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Default variation for SectionImageRight Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionImageRightSliceDefault = prismic.SharedSliceVariation<"default", Simplify<SectionImageRightSliceDefaultPrimary>, never>;

/**
 * Slice variation for *SectionImageRight*
 */
type SectionImageRightSliceVariation = SectionImageRightSliceDefault

/**
 * SectionImageRight Shared Slice
 *
 * - **API ID**: `section_image_right`
 * - **Description**: SectionImageRight
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SectionImageRightSlice = prismic.SharedSlice<"section_image_right", SectionImageRightSliceVariation>;

/**
 * Item in *Team → Default → Primary → members*
 */
export interface TeamSliceDefaultPrimaryMembersItem {
	/**
	 * name field in *Team → Default → Primary → members*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.default.primary.members[].name
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * image field in *Team → Default → Primary → members*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.default.primary.members[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * position field in *Team → Default → Primary → members*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.default.primary.members[].position
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	position: prismic.KeyTextField;
	
	/**
	 * linkedin field in *Team → Default → Primary → members*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.default.primary.members[].linkedin
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	linkedin: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Primary content in *Team → Default → Primary*
 */
export interface TeamSliceDefaultPrimary {
	/**
	 * title field in *Team → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * subtitle field in *Team → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subtitle: prismic.KeyTextField;
	
	/**
	 * members field in *Team → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team.default.primary.members[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	members: prismic.GroupField<Simplify<TeamSliceDefaultPrimaryMembersItem>>;
}

/**
 * Default variation for Team Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TeamSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TeamSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Team*
 */
type TeamSliceVariation = TeamSliceDefault

/**
 * Team Shared Slice
 *
 * - **API ID**: `team`
 * - **Description**: Team
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TeamSlice = prismic.SharedSlice<"team", TeamSliceVariation>;

/**
 * Primary content in *Trophies → Default → Primary*
 */
export interface TrophiesSliceDefaultPrimary {
	/**
	 * Title field in *Trophies → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trophies.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Subtitle field in *Trophies → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trophies.default.primary.subtitle
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	subtitle: prismic.KeyTextField;
}

/**
 * Primary content in *Trophies → Items*
 */
export interface TrophiesSliceDefaultItem {
	/**
	 * Year field in *Trophies → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: 2026
	 * - **API ID Path**: trophies.items[].year
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	year: prismic.KeyTextField;
	
	/**
	 * Event field in *Trophies → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: FIRA RoboWorld Cup
	 * - **API ID Path**: trophies.items[].event
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	event: prismic.KeyTextField;
	
	/**
	 * Location (country) field in *Trophies → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Canada
	 * - **API ID Path**: trophies.items[].location
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	location: prismic.KeyTextField;
	
	/**
	 * Trophy field in *Trophies → Items*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: gold
	 * - **API ID Path**: trophies.items[].medal
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	medal: prismic.SelectField<"gold" | "silver" | "bronze" | "laurel", "filled">;
	
	/**
	 * Place (e.g. 1st place) field in *Trophies → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trophies.items[].place
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	place: prismic.KeyTextField;
	
	/**
	 * Category / challenge field in *Trophies → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trophies.items[].category
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	category: prismic.KeyTextField;
	
	/**
	 * Short description (optional) field in *Trophies → Items*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trophies.items[].description
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;
}

/**
 * Default variation for Trophies Slice
 *
 * - **API ID**: `default`
 * - **Description**: Trophy history grouped by year
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TrophiesSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TrophiesSliceDefaultPrimary>, Simplify<TrophiesSliceDefaultItem>>;

/**
 * Slice variation for *Trophies*
 */
type TrophiesSliceVariation = TrophiesSliceDefault

/**
 * Trophies Shared Slice
 *
 * - **API ID**: `trophies`
 * - **Description**: Trophies
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TrophiesSlice = prismic.SharedSlice<"trophies", TrophiesSliceVariation>;

/**
 * Primary content in *AtHomeHero → Default → Primary*
 */
export interface AtHomeHeroSliceDefaultPrimary {
	/**
	 * Eyebrow (league / year) field in *AtHomeHero → Default → Primary*
	 *
	 * - **API ID Path**: at_home_hero.default.primary.eyebrow
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Title (robot name) field in *AtHomeHero → Default → Primary*
	 *
	 * - **API ID Path**: at_home_hero.default.primary.title
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Description field in *AtHomeHero → Default → Primary*
	 *
	 * - **API ID Path**: at_home_hero.default.primary.description
	 */
	description: prismic.KeyTextField;
	
	/**
	 * Target event line field in *AtHomeHero → Default → Primary*
	 *
	 * - **API ID Path**: at_home_hero.default.primary.event
	 */
	event: prismic.KeyTextField;
	
	/**
	 * Robot photo field in *AtHomeHero → Default → Primary*
	 *
	 * - **API ID Path**: at_home_hero.default.primary.image
	 */
	image: prismic.ImageField<never>;
	
}

/**
 * Default variation for AtHomeHero Slice
 *
 * - **API ID**: `default`
 * - **Description**: RoboCup@Home page header with robot photo
 */
export type AtHomeHeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<AtHomeHeroSliceDefaultPrimary>, never>;

/**
 * Slice variation for *AtHomeHero*
 */
type AtHomeHeroSliceVariation = AtHomeHeroSliceDefault

/**
 * AtHomeHero Shared Slice
 *
 * - **API ID**: `at_home_hero`
 * - **Description**: RoboCup@Home page header with robot photo
 */
export type AtHomeHeroSlice = prismic.SharedSlice<"at_home_hero", AtHomeHeroSliceVariation>;

/**
 * Item in *AtHomeMaterials → Default → Primary → Buttons*
 */
export interface AtHomeMaterialsSliceDefaultPrimaryButtonsItem {
	/**
	 * Label field in *AtHomeMaterials → Default → Primary → Buttons*
	 *
	 * - **API ID Path**: at_home_materials.default.primary.buttons[].label
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Link (web, document or PDF in media) field in *AtHomeMaterials → Default → Primary → Buttons*
	 *
	 * - **API ID Path**: at_home_materials.default.primary.buttons[].link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Primary style field in *AtHomeMaterials → Default → Primary → Buttons*
	 *
	 * - **API ID Path**: at_home_materials.default.primary.buttons[].primary
	 */
	primary: prismic.BooleanField;
	
}

/**
 * Item in *AtHomeMaterials → Default → Primary → Videos*
 */
export interface AtHomeMaterialsSliceDefaultPrimaryVideosItem {
	/**
	 * YouTube video field in *AtHomeMaterials → Default → Primary → Videos*
	 *
	 * - **API ID Path**: at_home_materials.default.primary.videos[].video
	 */
	video: prismic.EmbedField;
	
	/**
	 * Title field in *AtHomeMaterials → Default → Primary → Videos*
	 *
	 * - **API ID Path**: at_home_materials.default.primary.videos[].title
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Description field in *AtHomeMaterials → Default → Primary → Videos*
	 *
	 * - **API ID Path**: at_home_materials.default.primary.videos[].description
	 */
	description: prismic.KeyTextField;
	
}

/**
 * Primary content in *AtHomeMaterials → Default → Primary*
 */
export interface AtHomeMaterialsSliceDefaultPrimary {
	/**
	 * Title field in *AtHomeMaterials → Default → Primary*
	 *
	 * - **API ID Path**: at_home_materials.default.primary.title
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Buttons field in *AtHomeMaterials → Default → Primary*
	 *
	 * - **API ID Path**: at_home_materials.default.primary.buttons
	 */
	buttons: prismic.GroupField<Simplify<AtHomeMaterialsSliceDefaultPrimaryButtonsItem>>;
	
	/**
	 * Videos list title field in *AtHomeMaterials → Default → Primary*
	 *
	 * - **API ID Path**: at_home_materials.default.primary.videos_title
	 */
	videos_title: prismic.KeyTextField;
	
	/**
	 * Videos field in *AtHomeMaterials → Default → Primary*
	 *
	 * - **API ID Path**: at_home_materials.default.primary.videos
	 */
	videos: prismic.GroupField<Simplify<AtHomeMaterialsSliceDefaultPrimaryVideosItem>>;
	
}

/**
 * Default variation for AtHomeMaterials Slice
 *
 * - **API ID**: `default`
 * - **Description**: Qualification buttons and YouTube video player with playlist
 */
export type AtHomeMaterialsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<AtHomeMaterialsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *AtHomeMaterials*
 */
type AtHomeMaterialsSliceVariation = AtHomeMaterialsSliceDefault

/**
 * AtHomeMaterials Shared Slice
 *
 * - **API ID**: `at_home_materials`
 * - **Description**: Qualification buttons and YouTube video player with playlist
 */
export type AtHomeMaterialsSlice = prismic.SharedSlice<"at_home_materials", AtHomeMaterialsSliceVariation>;

/**
 * Item in *AtHomeGallery → Default → Primary → Photos*
 */
export interface AtHomeGallerySliceDefaultPrimaryPhotosItem {
	/**
	 * Photo (set the alt text) field in *AtHomeGallery → Default → Primary → Photos*
	 *
	 * - **API ID Path**: at_home_gallery.default.primary.photos[].image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Caption field in *AtHomeGallery → Default → Primary → Photos*
	 *
	 * - **API ID Path**: at_home_gallery.default.primary.photos[].caption
	 */
	caption: prismic.KeyTextField;
	
}

/**
 * Primary content in *AtHomeGallery → Default → Primary*
 */
export interface AtHomeGallerySliceDefaultPrimary {
	/**
	 * Title field in *AtHomeGallery → Default → Primary*
	 *
	 * - **API ID Path**: at_home_gallery.default.primary.title
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Photos field in *AtHomeGallery → Default → Primary*
	 *
	 * - **API ID Path**: at_home_gallery.default.primary.photos
	 */
	photos: prismic.GroupField<Simplify<AtHomeGallerySliceDefaultPrimaryPhotosItem>>;
	
}

/**
 * Default variation for AtHomeGallery Slice
 *
 * - **API ID**: `default`
 * - **Description**: Robot photo slider with thumbnails
 */
export type AtHomeGallerySliceDefault = prismic.SharedSliceVariation<"default", Simplify<AtHomeGallerySliceDefaultPrimary>, never>;

/**
 * Slice variation for *AtHomeGallery*
 */
type AtHomeGallerySliceVariation = AtHomeGallerySliceDefault

/**
 * AtHomeGallery Shared Slice
 *
 * - **API ID**: `at_home_gallery`
 * - **Description**: Robot photo slider with thumbnails
 */
export type AtHomeGallerySlice = prismic.SharedSlice<"at_home_gallery", AtHomeGallerySliceVariation>;

/**
 * Item in *AtHomePlatform → Default → Primary → Sections*
 */
export interface AtHomePlatformSliceDefaultPrimarySectionsItem {
	/**
	 * Title field in *AtHomePlatform → Default → Primary → Sections*
	 *
	 * - **API ID Path**: at_home_platform.default.primary.sections[].title
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Body field in *AtHomePlatform → Default → Primary → Sections*
	 *
	 * - **API ID Path**: at_home_platform.default.primary.sections[].body
	 */
	body: prismic.KeyTextField;
	
}

/**
 * Primary content in *AtHomePlatform → Default → Primary*
 */
export interface AtHomePlatformSliceDefaultPrimary {
	/**
	 * Title field in *AtHomePlatform → Default → Primary*
	 *
	 * - **API ID Path**: at_home_platform.default.primary.title
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Intro field in *AtHomePlatform → Default → Primary*
	 *
	 * - **API ID Path**: at_home_platform.default.primary.intro
	 */
	intro: prismic.KeyTextField;
	
	/**
	 * Sections field in *AtHomePlatform → Default → Primary*
	 *
	 * - **API ID Path**: at_home_platform.default.primary.sections
	 */
	sections: prismic.GroupField<Simplify<AtHomePlatformSliceDefaultPrimarySectionsItem>>;
	
	/**
	 * Safety note title field in *AtHomePlatform → Default → Primary*
	 *
	 * - **API ID Path**: at_home_platform.default.primary.note_title
	 */
	note_title: prismic.KeyTextField;
	
	/**
	 * Safety note body field in *AtHomePlatform → Default → Primary*
	 *
	 * - **API ID Path**: at_home_platform.default.primary.note_body
	 */
	note_body: prismic.KeyTextField;
	
}

/**
 * Default variation for AtHomePlatform Slice
 *
 * - **API ID**: `default`
 * - **Description**: Robot platform specs and safety note
 */
export type AtHomePlatformSliceDefault = prismic.SharedSliceVariation<"default", Simplify<AtHomePlatformSliceDefaultPrimary>, never>;

/**
 * Slice variation for *AtHomePlatform*
 */
type AtHomePlatformSliceVariation = AtHomePlatformSliceDefault

/**
 * AtHomePlatform Shared Slice
 *
 * - **API ID**: `at_home_platform`
 * - **Description**: Robot platform specs and safety note
 */
export type AtHomePlatformSlice = prismic.SharedSlice<"at_home_platform", AtHomePlatformSliceVariation>;

/**
 * Item in *AtHomeAchievements → Default → Primary → RoboCup participations*
 */
export interface AtHomeAchievementsSliceDefaultPrimaryRobocupItem {
	/**
	 * Year field in *AtHomeAchievements → Default → Primary → RoboCup participations*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.robocup[].year
	 */
	year: prismic.KeyTextField;
	
	/**
	 * Text field in *AtHomeAchievements → Default → Primary → RoboCup participations*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.robocup[].text
	 */
	text: prismic.KeyTextField;
	
}

/**
 * Item in *AtHomeAchievements → Default → Primary → Tournaments*
 */
export interface AtHomeAchievementsSliceDefaultPrimaryTournamentsItem {
	/**
	 * Year field in *AtHomeAchievements → Default → Primary → Tournaments*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.tournaments[].year
	 */
	year: prismic.KeyTextField;
	
	/**
	 * Text field in *AtHomeAchievements → Default → Primary → Tournaments*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.tournaments[].text
	 */
	text: prismic.KeyTextField;
	
}

/**
 * Item in *AtHomeAchievements → Default → Primary → Publications*
 */
export interface AtHomeAchievementsSliceDefaultPrimaryPublicationsItem {
	/**
	 * Title field in *AtHomeAchievements → Default → Primary → Publications*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.publications[].title
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Authors · venue · year field in *AtHomeAchievements → Default → Primary → Publications*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.publications[].meta
	 */
	meta: prismic.KeyTextField;
	
	/**
	 * PDF / DOI link field in *AtHomeAchievements → Default → Primary → Publications*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.publications[].link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Button label (PDF, DOI) field in *AtHomeAchievements → Default → Primary → Publications*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.publications[].link_label
	 */
	link_label: prismic.KeyTextField;
	
}

/**
 * Primary content in *AtHomeAchievements → Default → Primary*
 */
export interface AtHomeAchievementsSliceDefaultPrimary {
	/**
	 * Title field in *AtHomeAchievements → Default → Primary*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.title
	 */
	title: prismic.KeyTextField;
	
	/**
	 * RoboCup participations title field in *AtHomeAchievements → Default → Primary*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.robocup_title
	 */
	robocup_title: prismic.KeyTextField;
	
	/**
	 * RoboCup participations field in *AtHomeAchievements → Default → Primary*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.robocup
	 */
	robocup: prismic.GroupField<Simplify<AtHomeAchievementsSliceDefaultPrimaryRobocupItem>>;
	
	/**
	 * Tournaments title field in *AtHomeAchievements → Default → Primary*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.tournaments_title
	 */
	tournaments_title: prismic.KeyTextField;
	
	/**
	 * Tournaments field in *AtHomeAchievements → Default → Primary*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.tournaments
	 */
	tournaments: prismic.GroupField<Simplify<AtHomeAchievementsSliceDefaultPrimaryTournamentsItem>>;
	
	/**
	 * Competition history link label field in *AtHomeAchievements → Default → Primary*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.history_label
	 */
	history_label: prismic.KeyTextField;
	
	/**
	 * Competition history link field in *AtHomeAchievements → Default → Primary*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.history_link
	 */
	history_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Publications title field in *AtHomeAchievements → Default → Primary*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.publications_title
	 */
	publications_title: prismic.KeyTextField;
	
	/**
	 * Publications field in *AtHomeAchievements → Default → Primary*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.publications
	 */
	publications: prismic.GroupField<Simplify<AtHomeAchievementsSliceDefaultPrimaryPublicationsItem>>;
	
	/**
	 * All publications link label field in *AtHomeAchievements → Default → Primary*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.all_publications_label
	 */
	all_publications_label: prismic.KeyTextField;
	
	/**
	 * All publications link field in *AtHomeAchievements → Default → Primary*
	 *
	 * - **API ID Path**: at_home_achievements.default.primary.all_publications_link
	 */
	all_publications_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
}

/**
 * Default variation for AtHomeAchievements Slice
 *
 * - **API ID**: `default`
 * - **Description**: Competition history and relevant publications
 */
export type AtHomeAchievementsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<AtHomeAchievementsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *AtHomeAchievements*
 */
type AtHomeAchievementsSliceVariation = AtHomeAchievementsSliceDefault

/**
 * AtHomeAchievements Shared Slice
 *
 * - **API ID**: `at_home_achievements`
 * - **Description**: Competition history and relevant publications
 */
export type AtHomeAchievementsSlice = prismic.SharedSlice<"at_home_achievements", AtHomeAchievementsSliceVariation>;

/**
 * Item in *AtHomeRepos → Default → Primary → Repositories*
 */
export interface AtHomeReposSliceDefaultPrimaryReposItem {
	/**
	 * Name (owner/repo) field in *AtHomeRepos → Default → Primary → Repositories*
	 *
	 * - **API ID Path**: at_home_repos.default.primary.repos[].name
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Link field in *AtHomeRepos → Default → Primary → Repositories*
	 *
	 * - **API ID Path**: at_home_repos.default.primary.repos[].link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Badge (e.g. MAIN REPOSITORY · APACHE-2.0) field in *AtHomeRepos → Default → Primary → Repositories*
	 *
	 * - **API ID Path**: at_home_repos.default.primary.repos[].badge
	 */
	badge: prismic.KeyTextField;
	
	/**
	 * Description field in *AtHomeRepos → Default → Primary → Repositories*
	 *
	 * - **API ID Path**: at_home_repos.default.primary.repos[].description
	 */
	description: prismic.KeyTextField;
	
	/**
	 * Featured field in *AtHomeRepos → Default → Primary → Repositories*
	 *
	 * - **API ID Path**: at_home_repos.default.primary.repos[].featured
	 */
	featured: prismic.BooleanField;
	
}

/**
 * Item in *AtHomeRepos → Default → Primary → Packages*
 */
export interface AtHomeReposSliceDefaultPrimaryPackagesItem {
	/**
	 * Package field in *AtHomeRepos → Default → Primary → Packages*
	 *
	 * - **API ID Path**: at_home_repos.default.primary.packages[].name
	 */
	name: prismic.KeyTextField;
	
}

/**
 * Primary content in *AtHomeRepos → Default → Primary*
 */
export interface AtHomeReposSliceDefaultPrimary {
	/**
	 * Title field in *AtHomeRepos → Default → Primary*
	 *
	 * - **API ID Path**: at_home_repos.default.primary.title
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Repositories field in *AtHomeRepos → Default → Primary*
	 *
	 * - **API ID Path**: at_home_repos.default.primary.repos
	 */
	repos: prismic.GroupField<Simplify<AtHomeReposSliceDefaultPrimaryReposItem>>;
	
	/**
	 * Packages title field in *AtHomeRepos → Default → Primary*
	 *
	 * - **API ID Path**: at_home_repos.default.primary.packages_title
	 */
	packages_title: prismic.KeyTextField;
	
	/**
	 * Packages field in *AtHomeRepos → Default → Primary*
	 *
	 * - **API ID Path**: at_home_repos.default.primary.packages
	 */
	packages: prismic.GroupField<Simplify<AtHomeReposSliceDefaultPrimaryPackagesItem>>;
	
}

/**
 * Default variation for AtHomeRepos Slice
 *
 * - **API ID**: `default`
 * - **Description**: Open-source repositories and packages
 */
export type AtHomeReposSliceDefault = prismic.SharedSliceVariation<"default", Simplify<AtHomeReposSliceDefaultPrimary>, never>;

/**
 * Slice variation for *AtHomeRepos*
 */
type AtHomeReposSliceVariation = AtHomeReposSliceDefault

/**
 * AtHomeRepos Shared Slice
 *
 * - **API ID**: `at_home_repos`
 * - **Description**: Open-source repositories and packages
 */
export type AtHomeReposSlice = prismic.SharedSlice<"at_home_repos", AtHomeReposSliceVariation>;

/**
 * Item in *AtHomeTeam → Default → Primary → Key roles*
 */
export interface AtHomeTeamSliceDefaultPrimaryRolesItem {
	/**
	 * Role label field in *AtHomeTeam → Default → Primary → Key roles*
	 *
	 * - **API ID Path**: at_home_team.default.primary.roles[].label
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Name field in *AtHomeTeam → Default → Primary → Key roles*
	 *
	 * - **API ID Path**: at_home_team.default.primary.roles[].name
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Profile link field in *AtHomeTeam → Default → Primary → Key roles*
	 *
	 * - **API ID Path**: at_home_team.default.primary.roles[].link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Email field in *AtHomeTeam → Default → Primary → Key roles*
	 *
	 * - **API ID Path**: at_home_team.default.primary.roles[].email
	 */
	email: prismic.KeyTextField;
	
}

/**
 * Item in *AtHomeTeam → Default → Primary → Faculty*
 */
export interface AtHomeTeamSliceDefaultPrimaryFacultyItem {
	/**
	 * Name field in *AtHomeTeam → Default → Primary → Faculty*
	 *
	 * - **API ID Path**: at_home_team.default.primary.faculty[].name
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Role field in *AtHomeTeam → Default → Primary → Faculty*
	 *
	 * - **API ID Path**: at_home_team.default.primary.faculty[].role
	 */
	role: prismic.KeyTextField;
	
	/**
	 * Profile link field in *AtHomeTeam → Default → Primary → Faculty*
	 *
	 * - **API ID Path**: at_home_team.default.primary.faculty[].link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
}

/**
 * Item in *AtHomeTeam → Default → Primary → Co-leaders*
 */
export interface AtHomeTeamSliceDefaultPrimaryCoLeadersItem {
	/**
	 * Name field in *AtHomeTeam → Default → Primary → Co-leaders*
	 *
	 * - **API ID Path**: at_home_team.default.primary.co_leaders[].name
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Role field in *AtHomeTeam → Default → Primary → Co-leaders*
	 *
	 * - **API ID Path**: at_home_team.default.primary.co_leaders[].role
	 */
	role: prismic.KeyTextField;
	
	/**
	 * Profile link field in *AtHomeTeam → Default → Primary → Co-leaders*
	 *
	 * - **API ID Path**: at_home_team.default.primary.co_leaders[].link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
}

/**
 * Item in *AtHomeTeam → Default → Primary → Members*
 */
export interface AtHomeTeamSliceDefaultPrimaryMembersItem {
	/**
	 * Area (members are grouped by it) field in *AtHomeTeam → Default → Primary → Members*
	 *
	 * - **API ID Path**: at_home_team.default.primary.members[].area
	 */
	area: prismic.KeyTextField;
	
	/**
	 * Name field in *AtHomeTeam → Default → Primary → Members*
	 *
	 * - **API ID Path**: at_home_team.default.primary.members[].name
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Role field in *AtHomeTeam → Default → Primary → Members*
	 *
	 * - **API ID Path**: at_home_team.default.primary.members[].role
	 */
	role: prismic.KeyTextField;
	
	/**
	 * Profile link field in *AtHomeTeam → Default → Primary → Members*
	 *
	 * - **API ID Path**: at_home_team.default.primary.members[].link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
}

/**
 * Item in *AtHomeTeam → Default → Primary → Contact emails*
 */
export interface AtHomeTeamSliceDefaultPrimaryContactEmailsItem {
	/**
	 * Email field in *AtHomeTeam → Default → Primary → Contact emails*
	 *
	 * - **API ID Path**: at_home_team.default.primary.contact_emails[].email
	 */
	email: prismic.KeyTextField;
	
}

/**
 * Primary content in *AtHomeTeam → Default → Primary*
 */
export interface AtHomeTeamSliceDefaultPrimary {
	/**
	 * Title field in *AtHomeTeam → Default → Primary*
	 *
	 * - **API ID Path**: at_home_team.default.primary.title
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Key roles field in *AtHomeTeam → Default → Primary*
	 *
	 * - **API ID Path**: at_home_team.default.primary.roles
	 */
	roles: prismic.GroupField<Simplify<AtHomeTeamSliceDefaultPrimaryRolesItem>>;
	
	/**
	 * Faculty title field in *AtHomeTeam → Default → Primary*
	 *
	 * - **API ID Path**: at_home_team.default.primary.faculty_title
	 */
	faculty_title: prismic.KeyTextField;
	
	/**
	 * Faculty field in *AtHomeTeam → Default → Primary*
	 *
	 * - **API ID Path**: at_home_team.default.primary.faculty
	 */
	faculty: prismic.GroupField<Simplify<AtHomeTeamSliceDefaultPrimaryFacultyItem>>;
	
	/**
	 * Co-leader title field in *AtHomeTeam → Default → Primary*
	 *
	 * - **API ID Path**: at_home_team.default.primary.co_leader_title
	 */
	co_leader_title: prismic.KeyTextField;
	
	/**
	 * Co-leaders field in *AtHomeTeam → Default → Primary*
	 *
	 * - **API ID Path**: at_home_team.default.primary.co_leaders
	 */
	co_leaders: prismic.GroupField<Simplify<AtHomeTeamSliceDefaultPrimaryCoLeadersItem>>;
	
	/**
	 * Members title field in *AtHomeTeam → Default → Primary*
	 *
	 * - **API ID Path**: at_home_team.default.primary.members_title
	 */
	members_title: prismic.KeyTextField;
	
	/**
	 * Members field in *AtHomeTeam → Default → Primary*
	 *
	 * - **API ID Path**: at_home_team.default.primary.members
	 */
	members: prismic.GroupField<Simplify<AtHomeTeamSliceDefaultPrimaryMembersItem>>;
	
	/**
	 * Contact label field in *AtHomeTeam → Default → Primary*
	 *
	 * - **API ID Path**: at_home_team.default.primary.contact_label
	 */
	contact_label: prismic.KeyTextField;
	
	/**
	 * Contact emails field in *AtHomeTeam → Default → Primary*
	 *
	 * - **API ID Path**: at_home_team.default.primary.contact_emails
	 */
	contact_emails: prismic.GroupField<Simplify<AtHomeTeamSliceDefaultPrimaryContactEmailsItem>>;
	
}

/**
 * Default variation for AtHomeTeam Slice
 *
 * - **API ID**: `default`
 * - **Description**: Team roles, faculty, co-leader and members by area
 */
export type AtHomeTeamSliceDefault = prismic.SharedSliceVariation<"default", Simplify<AtHomeTeamSliceDefaultPrimary>, never>;

/**
 * Slice variation for *AtHomeTeam*
 */
type AtHomeTeamSliceVariation = AtHomeTeamSliceDefault

/**
 * AtHomeTeam Shared Slice
 *
 * - **API ID**: `at_home_team`
 * - **Description**: Team roles, faculty, co-leader and members by area
 */
export type AtHomeTeamSlice = prismic.SharedSlice<"at_home_team", AtHomeTeamSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			AboutDocument,
			AboutDocumentData,
			AboutDocumentDataSlicesSlice,
			AthomeDocument,
			AthomeDocumentData,
			AthomeDocumentDataSlicesSlice,
			AtHomeHeroSliceDefaultPrimary,
			AtHomeHeroSliceVariation,
			AtHomeHeroSliceDefault,
			AtHomeHeroSlice,
			AtHomeMaterialsSliceDefaultPrimaryButtonsItem,
			AtHomeMaterialsSliceDefaultPrimaryVideosItem,
			AtHomeMaterialsSliceDefaultPrimary,
			AtHomeMaterialsSliceVariation,
			AtHomeMaterialsSliceDefault,
			AtHomeMaterialsSlice,
			AtHomeGallerySliceDefaultPrimaryPhotosItem,
			AtHomeGallerySliceDefaultPrimary,
			AtHomeGallerySliceVariation,
			AtHomeGallerySliceDefault,
			AtHomeGallerySlice,
			AtHomePlatformSliceDefaultPrimarySectionsItem,
			AtHomePlatformSliceDefaultPrimary,
			AtHomePlatformSliceVariation,
			AtHomePlatformSliceDefault,
			AtHomePlatformSlice,
			AtHomeAchievementsSliceDefaultPrimaryRobocupItem,
			AtHomeAchievementsSliceDefaultPrimaryTournamentsItem,
			AtHomeAchievementsSliceDefaultPrimaryPublicationsItem,
			AtHomeAchievementsSliceDefaultPrimary,
			AtHomeAchievementsSliceVariation,
			AtHomeAchievementsSliceDefault,
			AtHomeAchievementsSlice,
			AtHomeReposSliceDefaultPrimaryReposItem,
			AtHomeReposSliceDefaultPrimaryPackagesItem,
			AtHomeReposSliceDefaultPrimary,
			AtHomeReposSliceVariation,
			AtHomeReposSliceDefault,
			AtHomeReposSlice,
			AtHomeTeamSliceDefaultPrimaryRolesItem,
			AtHomeTeamSliceDefaultPrimaryFacultyItem,
			AtHomeTeamSliceDefaultPrimaryCoLeadersItem,
			AtHomeTeamSliceDefaultPrimaryMembersItem,
			AtHomeTeamSliceDefaultPrimaryContactEmailsItem,
			AtHomeTeamSliceDefaultPrimary,
			AtHomeTeamSliceVariation,
			AtHomeTeamSliceDefault,
			AtHomeTeamSlice,
			AwardDocument,
			AwardDocumentData,
			AwardDocumentDataSlicesSlice,
			BlogDocument,
			BlogDocumentData,
			BlogDocumentDataSlicesSlice,
			BlogpostDocument,
			BlogpostDocumentData,
			BlogpostDocumentDataSlicesSlice,
			CompetitionDocument,
			CompetitionDocumentData,
			CompetitionDocumentDataSlicesSlice,
			ContactDocument,
			ContactDocumentData,
			ContactDocumentDataSlicesSlice,
			DonationsDocument,
			DonationsDocumentData,
			DonationsDocumentDataSlicesSlice,
			GalleryDocument,
			GalleryDocumentData,
			GalleryDocumentDataSlicesSlice,
			HomepageDocument,
			HomepageDocumentData,
			HomepageDocumentDataSlicesSlice,
			MenuDocument,
			MenuDocumentData,
			PublicationDocument,
			PublicationDocumentData,
			ResearchDocument,
			ResearchDocumentData,
			ResearchDocumentDataSlicesSlice,
			TabsDocument,
			TabsDocumentData,
			TabsDocumentDataMissionItem,
			TabsDocumentDataAboutItem,
			TabsDocumentDataProjectsItem,
			TeamDocument,
			TeamDocumentData,
			TeamDocumentDataSlicesSlice,
			UrucupDocument,
			UrucupDocumentData,
			UrucupDocumentDataSlicesSlice,
			AllDocumentTypes,
			AboutSlice,
			AboutSliceDefaultPrimary,
			AboutSliceVariation,
			AboutSliceDefault,
			BlogSlice,
			BlogSliceDefaultPrimary,
			BlogSliceVariation,
			BlogSliceDefault,
			BlogListSlice,
			BlogListSliceDefaultPrimary,
			BlogListSliceVariation,
			BlogListSliceDefault,
			BlogPostSlice,
			BlogPostSliceVariation,
			BlogPostSliceDefault,
			BreadcrumbSlice,
			BreadcrumbSliceVariation,
			BreadcrumbSliceDefault,
			ContactSlice,
			ContactSliceDefaultPrimary,
			ContactSliceVariation,
			ContactSliceDefault,
			DonationsContentSlice,
			DonationsContentSliceDefaultPrimary,
			DonationsContentSliceVariation,
			DonationsContentSliceDefault,
			GallerySlice,
			GallerySliceVariation,
			GallerySliceDefault,
			HeroSlice,
			HeroSliceDefaultPrimary,
			HeroSliceSliderPrimaryImagesItem,
			HeroSliceSliderPrimary,
			HeroSliceVideoPrimary,
			HeroSliceVariation,
			HeroSliceDefault,
			HeroSliceSlider,
			HeroSliceVideo,
			HeroSliceInternal,
			InternalHeroSlice,
			InternalHeroSliceDefaultPrimary,
			InternalHeroSliceVariation,
			InternalHeroSliceDefault,
			LandingSlice,
			LandingSliceDefaultPrimary,
			LandingSliceVariation,
			LandingSliceDefault,
			ResearchPublicationsSlice,
			ResearchPublicationsSliceDefaultPrimary,
			ResearchPublicationsSliceDefaultItem,
			ResearchPublicationsSliceVariation,
			ResearchPublicationsSliceDefault,
			SectionImageLeftSlice,
			SectionImageLeftSliceDefaultPrimary,
			SectionImageLeftSliceVariation,
			SectionImageLeftSliceDefault,
			SectionImageRightSlice,
			SectionImageRightSliceDefaultPrimary,
			SectionImageRightSliceVariation,
			SectionImageRightSliceDefault,
			TeamSlice,
			TeamSliceDefaultPrimaryMembersItem,
			TeamSliceDefaultPrimary,
			TeamSliceVariation,
			TeamSliceDefault,
			TrophiesSlice,
			TrophiesSliceDefaultPrimary,
			TrophiesSliceDefaultItem,
			TrophiesSliceVariation,
			TrophiesSliceDefault
		}
	}
}