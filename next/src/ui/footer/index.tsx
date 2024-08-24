import { getSite } from '@/lib/sanity/queries'
import Navigation from './Navigation'
import Social from '@/ui/Social'
import { PortableText } from '@portabletext/react'
import Link from 'next/link'
import Img from '../Img'
import Image from 'next/image'
import footerImg from '@/assets/footer.png'

export default async function Footer() {
	const { title, logo, copyright } = await getSite()

	const logoImage = logo?.image?.light || logo?.image?.default

	return (
		<div className="w-full">
			{/* Image with partial overlap above footer */}
			<div className="relative z-10 -mb-12 flex justify-center overflow-hidden">
				<div className="flex h-[80%] w-full justify-center">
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
					<div className="flex h-full w-full flex-col items-center justify-between gap-5 px-mobileSides sm:flex-row sm:items-start sm:gap-0 lg:px-sides">
						<div className="flex flex-col gap-3">
							<Link href="/">
								{logoImage ? (
									<Img
										className="max-h-[3.5em] w-auto invert"
										image={logoImage}
										alt={logo?.name || title}
									/>
								) : (
									title
								)}
							</Link>
							<p className="font-bold">Tax & Mortgage Advisors</p>
							<div className="flex items-center">
								<Social />
							</div>
						</div>
						<Navigation />
					</div>
				</div>
				<div className="flex w-full flex-col items-center justify-center px-mobileSides text-base text-lightGray lg:px-sides">
					<hr className="h-[2px] w-full bg-[#ebeaed] opacity-50" />
					<div className="flex w-full items-center justify-between py-8 text-sm">
						<div className="flex items-center justify-center gap-1">
							&copy;{copyright ? <PortableText value={copyright} /> : title}
							{new Date().getFullYear()}. All rights reserved.
						</div>
						<p>Designed and Built by The Curious Bunny</p>
					</div>
				</div>
			</footer>
		</div>
	)
}
