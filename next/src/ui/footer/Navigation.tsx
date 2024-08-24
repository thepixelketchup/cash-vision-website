import { footerLinks } from './footerData'
import FooterLinks from './FooterLinks'

export default function FooterMenu() {
	return (
		<div className="flex items-center justify-center">
			<div className="grid h-full w-full grid-cols-1 gap-x-5 gap-y-2 text-footerBlue md:grid-cols-2 md:gap-10 lg:flex">
				{Object.keys(footerLinks).map((key, index) => (
					<FooterLinks key={index} title={key} links={footerLinks[key]} />
				))}
			</div>
		</div>
	)
}
