import { cn } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import logo from '../../assets/logo.webp'
import css from './Header.module.css'
import Navigation from './Navigation'
import Wrapper from './Wrapper'

export default async function Header() {
	return (
		<Wrapper className="sticky top-0 z-50 w-full bg-white text-black shadow-lg max-md:header-open:shadow-lg">
			<div
				className={cn(
					css.header,
					'mx-auto flex items-center justify-between gap-x-6 p-3 px-mobileSides',
				)}
			>
				<div className="[grid-area:logo]">
					<Link className={cn('h3 md:h2 inline-block w-[250px]')} href="/">
						<Image
							src={logo}
							className="inline-block w-[120px] invert md:w-[250px] xl:w-[350px]"
							alt="cash-vision"
						/>
					</Link>
				</div>
				<Navigation />
			</div>
		</Wrapper>
	)
}
