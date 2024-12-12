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
import FooterRating from "@/ui/footer/FooterRating";
import LanguageTitle from "@/ui/footer/LanguageTitle";
import BottomFooter from "@/ui/footer/BottomFooter";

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
					<div className="flex h-full w-full flex-col items-start justify-between gap-5 px-mobileSides sm:gap-0 lg:flex-row xl:px-sides">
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
								<LanguageTitle />
								<div className="flex items-center">
									<Social />
								</div>
							</div>
							<FooterRating className="flex lg:hidden" />
						</div>
						<Navigation />
						<FooterAccordion />
					</div>
				</div>

				<BottomFooter copyright={copyright} title={title} />
			</footer>
		</div>
	)
}
