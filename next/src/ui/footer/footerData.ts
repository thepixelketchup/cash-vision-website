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
		{
			link: 'FAQs',
			href: '/faq',
		},
	],
	Mortgage: [
		{
			link: 'Resources',
			href: '#',
		},
		{
			link: 'Calculator',
			href: '/mortgage/maximum-mortgage-calculator',
		},
		{
			link: 'Interest Rates',
			href: '/mortgage/mortgage-interest-rates',
		},
		{
			link: 'Client Login',
			href: '#',
		},
		{
			link: 'Mortgage FAQs',
			href: '/faq/mortgage',
		},
	],
	Tax: [
		{
			link: 'Resources',
			href: '#',
		},
		{
			link: 'Interest Providers',
			href: '/tax/interest-providers',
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
			href: '/governance',
		},
		// {
		// 	link: 'Downloads',
		// 	href: '/downloads',
		// },
	],
}
