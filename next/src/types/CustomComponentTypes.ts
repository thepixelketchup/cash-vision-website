import { StaticImageData } from 'next/image'
import { IconType } from 'react-icons'

export type FooterLinkType = {
	link: string
	href: string
	target?: string
}

export type FooterLinksProps = {
	title: string
	links: FooterLinkType[]
}

// Features Component

export type FeaturesCardData = FeaturesCardProps[]

export type FeaturesCardProps = {
	title: string
	description: string
	Icon: IconType
	className?: string
}


// Featured FAQ Component
export type FeaturedFaqType = {
	heading: string
	desc: string
}

// ServicesCard Component

export type ServicesCardProps = {
	title: string
	description: string
	image: StaticImageData
	icon?: boolean
	imagePos: "right" | "left"
	buttons: {
		text: string
		href: string
	}[]
	buttonClassName?: string
}

export type ServicesDataType = Omit<ServicesCardProps, 'imagePos'>


// CustomButton Component

export type CustomButtonProps = {
	text?: string
	className?: string
	onClick?: () => void
	type: 'button' | 'submit' | 'reset'
	variants?:
	| 'primary'
	| 'secondary'
	| 'destructive'
	| 'outline'
	| 'ghost'
	| 'icon'
	| 'withIcon'
	| 'loading'
	Icon?: IconType
	href?: string
	iconPos?: 'left' | 'right'
	disabled?: boolean
}

// Banner Component

export type BannerProps = {
	imgUrl?: string | StaticImageData
	heading: string
	dutchHeading?: string
	subheading?: string
	dutchSubHeading?: string
	className?: string
	button?: boolean
	buttonText?: string
	buttonLink?: string
}

// Tax-Mortgage Features Component
export type FeaturesProps = {
	title?: string
	featuresData: FeaturesCardType[]
}

// TabNavigation Component

export type TabNavigationProps = {
	baseUrl: string
	className?: string
}

export type TabListItemProps = {
	baseUrl: string
	path: string
	label: string
}

// FAQAccordion Component

export type FAQItem = {
	heading: string
	content: string
}

export type FAQCategory = {
	title: string
	subtitle: string
	[section: string]: FAQItem[] | string // Allows both string types for 'title' and 'subtitle', and FAQItem[] for dynamic sections
}

export type FAQData = {
	title: string
	subtitle: string
	tax: FAQCategory
	mortgage: FAQCategory
}



export type FAQAccordionProps = {
	category: 'all' | 'tax' | 'mortgage'
}

// Hero Component
export type HeroPropTypes = {
	language: String
	title: string
	subtitle: string
	description: string
	cta: string
	features: string[]
}

// Stats Component
export type StatsPropTypes = {
	stats: Record<string, string>
	title: string
	description: string
	buttons: StatsButtonType[]
}

type StatsButtonType = {
	text: string
	link: string
}

//Services Component
export type ServicesComponentType = {
	title: string;
	cardData: {
		[key: string]: CardDataType;
	};
};

type CardDataType = {
	cardTitle: string;
	cardDesc: string;
	image: StaticImageData;
	buttons: {
		text: string;
		href: string;
	}[];
};

//Features Component
export type FeaturesComponentType = {
	desc1: string
	desc2: string
	featureCards: FeaturesCardType[]
	cta: string
}

type FeaturesCardType = {
	title: string
	description: string
	Icon: IconType
}

//Testimonials Component
export type TestimonialsComponentType = {
	title: string
	description: string
	category: "about" | "tax" | "mortgage"
	testimonialData: TestimonialsDataType[]
}

export type TestimonialsDataType = {
	id: number | string
	text: string
	name: string
	image?: StaticImageData | string
	reviewNumber?: number
	reviewLink?: string
}

export type ResourcesComponentType = {
	buttonURL: string
	category?: "tax" | "mortgage"
	blogs: BlogDataType[]
	title: string
	cta: string
}

type BlogDataType = {
	image: StaticImageData
	text: string
	link: string
}

export type FAQComponentType = {
	title: string
	category: "tax" | "mortgage"
	faqData: FAQDataType[]
}

type FAQDataType = {
	heading: string
	desc: string
}

export type TaxServicesComponentType = {
	title: string
	category: "tax" | "mortgage"
	description: string
	buttons: {
		text: string
		href: string
	}[]
	cardData: CardDataType
}

//About Us Page
export type AboutUsBanner = Pick<BannerProps, 'heading'> & {
	breadcrumbs: Breadcrumb[]
}

type Breadcrumb = {
	text: string,
	link: string,
}

export type TeamProps = {
	title: string
	teamData: TeamInfo[]
}

type TeamInfo = {
	name: string
	image: StaticImageData
	description: string[]
}

export type AboutServicesType = {
	title: string
	description: string
	servicesDesc: AboutUsServiceData[]
}

type AboutUsServiceData = {
	title: string
	description: string
}

//Contact Us

export type ContactUsInfoType = {
	title: string
	contactData: ContactCardType[]
	secondTitle: string
	socials: {
		icon: IconType
		title: string
		link: string
	}[]
	thirdTitle: string
	description: string
	cta: string
}

type ContactCardType = {
	icon: IconType
	content: {
		heading: string
		subheading: string
	}[]
}

export type ContactFormType = {
	title: string
	fields: ContactFormField[]
	cta: {
		initial: string
		loading: string
		final: string
	}
}

export type ContactFormField = {
	type: string;
	name: string;
	placeholder: string;
	ref?: any;
}
