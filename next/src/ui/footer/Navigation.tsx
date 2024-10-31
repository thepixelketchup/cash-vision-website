"use client"

import FooterLinks from './FooterLinks'
import FooterRating from "@/ui/footer/FooterRating";
import {useLanguage} from "@/context/LanguageContext";

export default function FooterMenu() {

	const {translations} = useLanguage()

	const footerLinks = translations.footer as Record<string, { link: string; href: string }[]>;

	return (
		<div className="hidden items-center justify-center md:flex">
			<div className="hidden h-full w-full gap-x-5 text-footerBlue md:flex lg:gap-10">
				{Object.keys(footerLinks).map(
					(key, index) =>
						key.toLowerCase() !== 'legalities' && (
							<FooterLinks key={index} title={key} links={footerLinks[key]} />
						),
				)}
				<FooterRating />
			</div>
		</div>
	)
}
