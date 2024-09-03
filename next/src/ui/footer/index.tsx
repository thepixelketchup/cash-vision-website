import footerImg from '@/assets/footer.png'
import { getSite } from '@/lib/sanity/queries'
import { cn } from '@/lib/utils'
import Social from '@/ui/Social'
import { PortableText } from '@portabletext/react'
import Image from 'next/image'
import Link from 'next/link'
import Img from '../Img'
import LanguageSwitcher from '../LanguageSwitcher'
import FooterAccordion from './FooterAccordion'
import Navigation from './Navigation'

export default async function Footer({ className }: { className?: string }) {
	const { title, logo, copyright } = await getSite()

	const logoImage = logo?.image?.light || logo?.image?.default

	return (
		<div className="w-full">
			{/* Image with partial overlap above footer */}
			<div className="relative z-10 -mb-5 flex justify-center overflow-hidden md:-mb-12">
				<div className={cn('flex h-[80%] w-full justify-center', className)}>
					<Image
						src={footerImg}
						alt="footer-image"
						className="w-full object-cover"
					/>
				</div>
			</div>

			{/* Footer */}
			<footer className="relative z-20 flex min-h-[30vh] w-full flex-col items-center justify-center gap-10 bg-white pt-7 text-center text-black shadow-footer">
				<div className="flex h-full w-full items-center justify-center pb-16 pt-10">
					<div className="flex h-full w-full flex-col items-start justify-between gap-5 px-mobileSides sm:gap-0 md:flex-row lg:px-sides">
						<div className="flex flex-col gap-3">
							<Link href="/">
								{logoImage ? (
									<Img
										className="h-[2.5em] w-auto invert lg:h-[3.5rem]"
										image={logoImage}
										alt={logo?.name || title}
									/>
								) : (
									title
								)}
							</Link>
							<p className="xl:text-md text-left text-[12px] font-bold lg:text-sm">
								Tax & Mortgage
								<br /> Advisors
							</p>
							<div className="flex items-center">
								<Social />
							</div>
							<LanguageSwitcher />
						</div>
						<Navigation />
						<FooterAccordion />
					</div>
				</div>
				<div className="flex w-full flex-col items-center justify-center px-mobileSides text-base text-lightGray lg:px-sides">
					<hr className="h-[2px] w-full bg-[#ebeaed] opacity-50" />
					<div className="flex w-full flex-col items-center justify-between py-8 text-[12px] sm:flex-row md:text-sm">
						<div className="flex items-center justify-center gap-1">
							&copy;{copyright ? <PortableText value={copyright} /> : title}
							{new Date().getFullYear()}. All rights reserved.
						</div>
						<p>Designed and Built by The Curious Bunny Studios</p>
					</div>
				</div>
			</footer>
		</div>
	)
}
