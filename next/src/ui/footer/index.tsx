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
			<footer className="relative z-20 bg-ink text-center text-canvas">
				<div className="section border-b border-canvas/20">
					<div className="mx-auto max-w-screen-xl space-y-8">
						<div className="flex flex-wrap justify-between gap-x-12 gap-y-8">
							<div className="flex flex-col gap-3 self-start max-sm:mx-auto max-sm:items-center">
								<Link className="h3 md:h2 max-w-max" href="/">
									{logoImage ? (
										<Img
											className="max-h-[1.5em] w-auto"
											image={logoImage}
											alt={logo?.name || title}
										/>
									) : (
										title
									)}
								</Link>
								<Social />
							</div>
							<Navigation />
						</div>
					</div>
				</div>
				<div className="flex flex-wrap justify-center gap-x-6 gap-y-2 p-4 text-sm">
					&copy; {new Date().getFullYear()}{' '}
					{copyright ? <PortableText value={copyright} /> : title}
				</div>
			</footer>
		</div>
	)
}
