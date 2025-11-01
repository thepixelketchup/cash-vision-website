import { FooterLinksProps } from '@/types/CustomComponentTypes'
import Link from 'next/link'

export default function FooterLinks({ links, title }: FooterLinksProps) {
	return (
		<div className="relative flex flex-col items-start">
			<h2 className="flex items-center pb-8 text-base font-normal">
				{title}
			</h2>
			<div className="flex flex-col items-start gap-3 transition-all duration-300">
				{links.map((link, index) => (
					<Link
						key={index}
						href={link.href}
						target={link.target ? link.target : "_self"}
						className="text-left text-[12px] md:text-sm"
					>
						{link.link}
					</Link>
				))}
			</div>
		</div>
	)
}
