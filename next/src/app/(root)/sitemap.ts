import { fetchSanity, groq } from '@/lib/sanity/fetch'
import type { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const allPages = await fetchSanity<Record<string, MetadataRoute.Sitemap>>(
		groq`{
			'pages': *[
				_type == 'page' &&
				!(metadata.slug.current in ['404']) &&
				metadata.noIndex != true
			]|order(metadata.slug.current){
				'url': $baseUrl + select(metadata.slug.current == 'index' => '', metadata.slug.current),
				'lastModified': _updatedAt,
				'priority': select(
					metadata.slug.current == 'index' => 1,
					0.5
				),
			},
			'posts': *[_type == 'blog.post' && metadata.noIndex != true]|order(name){
				'url': $baseUrl + 'blog/' + metadata.slug.current,
				'lastModified': _updatedAt,
				'priority': 0.4
			}
		}`,
		{
			params: {
				baseUrl: process.env.NEXT_PUBLIC_BASE_URL + '/',
			},
		},
	)

	const staticPages = [
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/contact-us',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/about-us',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/book-appointment',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/cookie-policy',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/governance',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/disclaimer',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/privacy-policy',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/tnc',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/tax',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/mortgage',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/mortgage/providers',
		},
		{
			url:
				process.env.NEXT_PUBLIC_BASE_URL +
				'/mortgage/maximum-mortgage-calculator',
		},
		{
			url:
				process.env.NEXT_PUBLIC_BASE_URL + '/mortgage/mortgage-interest-rates',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/faq',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/faq/tax',
		},
		{
			url: process.env.NEXT_PUBLIC_BASE_URL + '/faq/mortgage',
		},
	]

	return [...Object.values(allPages).flat(), ...staticPages]
}
