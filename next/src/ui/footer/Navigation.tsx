import { footerLinks } from './footerData'
import FooterLinks from './FooterLinks'

export default function FooterMenu() {
	return (
		<div className="hidden items-center justify-center md:flex">
			<div className="hidden h-full w-full gap-x-5 text-footerBlue md:flex md:gap-10">
				{Object.keys(footerLinks).map((key, index) => (
					<FooterLinks key={index} title={key} links={footerLinks[key]} />
				))}
			</div>
		</div>
	)
}
