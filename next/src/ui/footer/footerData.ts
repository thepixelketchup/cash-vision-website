import { FooterLinkType } from '@/types/CustomComponentTypes'

export const footerLinks: Record<string, FooterLinkType[]> = {
	'About Us': [
		{
			link: 'Team',
			href: '/about-us',
		},
		{
			link: 'Contact Us',
			href: '/contact-us',
		},
	],
	Mortgage: [
		{
			link: 'Calculator',
			href: '/mortgage/maximum-mortgage-calculator',
		},
		{
			link: 'Interest Rates',
			href: '/mortgage/mortgage-interest-rates',
		},
		{
			link: 'Interest Providers',
			href: '/mortgage/providers',
		},
		{
			link: 'Client Login',
			href: 'https://clientportal.cash-vision.nl/login',
		},
		{
			link: 'Knowledge Hub',
			href: '/knowledge-hub/mortgage',
		},
		{
			link: 'Mortgage FAQs',
			href: '/faq/mortgage',
		},
	],
	Tax: [
		{
			link: 'Knowledge Hub',
			href: '/knowledge-hub/tax',
		},
		{
			link: 'Tax FAQs',
			href: '/faq/tax',
		},
	],
	Legalities: [
		{
			link: 'Privacy Policy',
			href: '/privacy-policy',
		},
		{
			link: 'Terms & Conditions',
			href: '/tnc',
		},
		// {
		// 	link: 'Copyright',
		// 	href: '/copyright',
		// },
		{
			link: 'Disclaimer',
			href: '/disclaimer',
		},
		{
			link: 'Cookie Policy',
			href: 'cookie-policy',
		},
		{
			link: 'Governance',
			href: "https://jade-lynea-8.tiiny.site/",
		},
		// {
		// 	link: 'Downloads',
		// 	href: '/downloads',
		// },
	],
}
