import { getSite } from '@/lib/sanity/queries'
import CTA from './CTA'
import { cn } from '@/lib/utils'

import {FaLinkedin, FaSquareInstagram, FaTiktok, FaYoutube} from 'react-icons/fa6'
import {IoIosLink, IoLogoFacebook} from 'react-icons/io'
import {
	FaFacebookSquare,
	FaGithubSquare,
	FaInstagramSquare,
	FaTwitterSquare,
} from 'react-icons/fa'
import Link from "next/link";

export default async function Social({
	className,
}: React.HTMLProps<HTMLDivElement>) {
	const { social } = await getSite()

	if (!social?.items?.length) return null

	return (
		<nav className={cn('group grid grid-cols-2 lg:gap-5 items-center', className)}>
			{social.items.map((item, key) => {
				switch (item._type) {
					case 'link':
						return (
							<CTA
								className="py-1 pr-2 hover:!opacity-100 group-has-[a:hover]:opacity-50"
								link={item}
								key={key}
							>
								<Icon
									size={16}
									url={item.external}
									aria-label={item.label}
									className="text-lightGray"
								/>
							</CTA>
						)

					default:
						return null
				}
			})}
		</nav>
	)
}

function Icon({
	url,
	...props
}: { url?: string } & React.HTMLProps<SVGElement>) {
	if (!url) return null

	return url?.includes('facebook.com') ? (
		<Link href="https://www.facebook.com/Cashvisiontaxmortgage/" target="_blank" className="flex gap-1">
			<FaFacebookSquare className="h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]" />
			<p className="text-xs lg:text-sm">Facebook</p>
		</Link>
	) : url?.includes('instagram.com') ? (
		<Link href="https://www.instagram.com/cash_visionnl/" target="_blank" className="flex gap-1">
			<FaSquareInstagram className="h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]" />
			<p className="text-xs lg:text-sm">Instagram</p>
		</Link>
	) : url?.includes('linkedin.com') ? (
		<Link href="https://www.linkedin.com/company/cash-vision-tax-mortgage-advisors?originalSubdomain=nl" target="_blank" className="flex gap-1">
			<FaLinkedin className="h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]" />
			<p className="text-xs lg:text-sm">Linkedin</p>
		</Link>
	) : (
		<IoIosLink {...props} />
	)
}
