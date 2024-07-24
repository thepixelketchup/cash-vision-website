import Img, { Source } from '@/ui/Img'
import { cn } from '@/lib/utils'
import css from './Hero.module.css'
import heroImg from '../../assets/hero.avif'
import Image from 'next/image'
import Link from 'next/link'

export default function Hero({
	content,
	bgImage,
}: Partial<{
	content: any
	bgImage: Sanity.Image
}>) {
	const btnInfo = [
		{
			text: 'Tax',
			href: '/tax',
		},
		{
			text: 'Mortgage',
			href: '/mortgage',
		},
	]
	return (
		<section
			className={cn(
				'grid h-screen w-full overflow-hidden bg-ink text-canvas *:col-span-full *:row-span-full',
			)}
		>
			{bgImage?.asset && (
				<Image
					className="size-full max-h-fold object-cover"
					src={heroImg}
					alt="hero-img"
					draggable={false}
				/>
			)}

			{content && (
				<div className="section flex w-full flex-col">
					<div
						className={cn(
							'richtext relative isolate flex h-full w-full flex-col items-center justify-center',
							bgImage?.asset && 'text-shadow',
							css.txt,
						)}
					>
						<p className="text-9xl font-medium uppercase">Cash Vision</p>
						<p className="text-center text-2xl text-canvas/80">
							It's not just about the numbers
							<br /> We know what your money needs
						</p>
						<CTAButtons btnInfo={btnInfo} />
					</div>
				</div>
			)}
		</section>
	)
}

function CTAButtons({
	btnInfo,
}: {
	btnInfo: { text: string; href: string }[]
}) {
	return (
		<div className="flex gap-5 py-5">
			{btnInfo.map((btn, index) => (
				<button
					key={index}
					className="rounded-md bg-white px-8 py-2.5 font-medium text-black shadow-md"
				>
					{btn.text}
				</button>
			))}
		</div>
	)
}
