import footerImg from '@/assets/footer.png'
import { getSite } from '@/lib/sanity/queries'
import { cn } from '@/lib/utils'
import Social from '@/ui/Social'
import { PortableText } from '@portabletext/react'
import Image from 'next/image'
import Link from 'next/link'
import CustomButton from '../CustomButton'
import Img from '../Img'
import LanguageSwitcher from '../LanguageSwitcher'
import FooterAccordion from './FooterAccordion'
import { footerLinks } from './footerData'
import Navigation from './Navigation'

export default async function Footer({ className }: { className?: string }) {
	const { title, logo, copyright } = await getSite()

	const logoImage = logo?.image?.light || logo?.image?.default

	return (
		<div className="w-full">
			<div className="relative -z-10 -mb-5 flex justify-center overflow-hidden md:-mb-5">
				<div className={cn('flex h-[80%] w-full justify-center', className)}>
					<Image
						src={footerImg}
						alt="footer-image"
						className="w-full object-cover"
					/>
				</div>
			</div>
			<footer className="relative flex min-h-[30vh] w-full flex-col items-center justify-center gap-10 bg-white pt-7 text-center text-black shadow-footer">
				<div className="flex h-full w-full items-center justify-center pb-16 pt-10">
					<div className="flex h-full w-full flex-col items-start justify-between gap-5 px-mobileSides sm:gap-0 md:flex-row xl:px-sides">
						<div className="flex w-full flex-col justify-between gap-5 md:w-auto">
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
							</div>
							<FooterRating className="flex md:hidden" />
						</div>
						<Navigation />
						<FooterAccordion />
					</div>
				</div>

				<div className="flex w-full flex-col items-center justify-center px-mobileSides text-base text-lightGray xl:px-sides">
					<hr className="h-[2px] w-full bg-[#ebeaed] opacity-50" />
					<div className="flex w-full flex-col gap-3 sm:gap-0 items-center justify-between py-8 text-[12px] sm:flex-row md:text-[10px] md:text-sm lg:text-sm">
						<div className="flex flex-col items-center justify-center md:text-[10px] lg:text-sm">
							<div className="flex gap-1 md:gap-1 lg:gap-2">
								&copy;{copyright ? <PortableText value={copyright} /> : title}
								{new Date().getFullYear()}.
							</div>
							All rights reserved.
						</div>
						<div className="hidden items-center justify-center gap-2 text-[12px] text-darkBlue md:flex lg:gap-5 xl:text-sm">
							{footerLinks['Legalities'].map((link, index) => (
								<Link key={index} href={link.href}>
									{link.link}
								</Link>
							))}
						</div>
						<p className="flex flex-col items-center justify-center text-center md:text-[10px] lg:text-sm">
							<Link href="https://www.thecuriousbunny.nl/" target="_blank">
								Designed and Built by <br />
								The Curious Bunny Studios
							</Link>
						</p>
					</div>
				</div>
			</footer>
		</div>
	)
}

export function FooterRating({ className }: { className?: string }) {
	return (
		<Link
			target="_blank"
			href="https://www.google.com/maps/place/Cash+Vision/@52.3082866,4.9273582,17z/data=!4m8!3m7!1s0x49230bab87cd50a1:0x90b042192fd63198!8m2!3d52.3082866!4d4.9299331!9m1!1b1!16s%2Fg%2F11t2t_1qb6?entry=ttu&g_ep=EgoyMDI0MDkxMS4wIKXMDSoASAFQAw%3D%3D"
			className={cn(
				'flex w-[200px] flex-col items-center gap-5 lg:w-[250px]',
				className,
			)}
		>
			<div className="flex w-full flex-col items-start gap-2 rounded-lg bg-beige200 p-2 text-darkBlue900">
				<p className="text-sm font-medium">Our rating</p>
				<h2 className="text-3xl font-bold">5.0</h2>
				<p className="text-sm font-medium">based on 70 reviews</p>
			</div>
			<CustomButton
				type="button"
				text="Book Appointment"
				href="/book-appointment"
				className="w-full rounded-lg text-sm lg:text-base"
			/>
		</Link>
	)
}
