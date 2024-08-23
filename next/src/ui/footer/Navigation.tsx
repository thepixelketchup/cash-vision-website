import { footerLinks } from './footerData'
import FooterLinks from './FooterLinks'

export default function FooterMenu() {
	return (
		<div className="flex items-center justify-center">
			<div className="text-footerBlue grid h-full w-full grid-cols-2 gap-x-5 gap-y-2 md:flex md:gap-10">
				{Object.keys(footerLinks).map((key, index) => (
					<FooterLinks key={index} title={key} links={footerLinks[key]} />
				))}
			</div>
		</div>
	)
}
