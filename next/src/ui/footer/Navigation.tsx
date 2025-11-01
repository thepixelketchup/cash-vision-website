'use client'

import { useLanguage } from '@/context/LanguageContext'
import FooterRating from '@/ui/footer/FooterRating'
import FooterLinks from './FooterLinks'

export default function FooterMenu() {
	const { translations } = useLanguage()

	const footerLinks = translations.footer as Record<
		string,
		{ link: string; href: string, target?: string }[]
	>

	return (
		<div className="hidden items-center justify-center lg:flex">
			<div className="hidden h-full w-full gap-x-5 text-footerBlue lg:flex lg:gap-10">
				{Object.keys(footerLinks).map(
					(key, index) =>
						key.toLowerCase() !== 'legalities' &&
						key.toLowerCase() !== 'juridische zaken' && (
							<FooterLinks key={index} title={key} links={footerLinks[key]} />
						),
				)}
				<FooterRating />
			</div>
		</div>
	)
}
