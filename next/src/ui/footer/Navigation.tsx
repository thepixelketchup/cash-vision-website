import { FooterRating } from '.'
import { footerLinks } from './footerData'
import FooterLinks from './FooterLinks'

export default function FooterMenu() {
	return (
		<div className="hidden items-center justify-center md:flex">
			<div className="hidden h-full w-full gap-x-6 text-footerBlue md:flex lg:gap-10">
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
