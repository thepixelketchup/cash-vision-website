import { getSite } from '@/lib/sanity/queries'
import Wrapper from './Wrapper'
import Link from 'next/link'
import Img from '../Img'
import Navigation from './Navigation'
import CTAList from '@/ui/CTAList'
import Toggle from './Toggle'
import { cn } from '@/lib/utils'
import css from './Header.module.css'
import logo from '../../assets/logo.webp'
import Image from 'next/image'

const ctas = [
	{
		text: 'Tax',
		href: '/tax',
	},
	{
		text: 'Mortgage',
		href: '/about',
	},
]

export default async function Header() {
	return (
		<Wrapper className="frosted-glass fixed top-0 z-10 w-full bg-transparent text-white max-md:header-open:shadow-lg">
			<div
				className={cn(
					css.header,
					'mx-auto flex max-w-screen-2xl items-center justify-between gap-x-6 p-4',
				)}
			>
				<div className="[grid-area:logo]">
					<Link className={cn('h3 md:h2 inline-block max-w-[250px]')} href="/">
						<Image
							src={logo}
							className="inline-block max-h-[1.2em] w-auto"
							alt="cash-vision"
						/>
					</Link>
				</div>
				<Navigation />
			</div>
		</Wrapper>
	)
}
