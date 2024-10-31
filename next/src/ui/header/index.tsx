import Wrapper from './Wrapper'
import Link from 'next/link'
import Navigation from './Navigation'
import { cn } from '@/lib/utils'
import css from './Header.module.css'
import logo from '../../assets/logo.webp'
import Image from 'next/image'

export default async function Header() {
	return (
		<Wrapper className="z-50 sticky top-0 w-full bg-white text-black shadow-lg max-md:header-open:shadow-lg">
			<div
				className={cn(
					css.header,
					'mx-auto flex items-center justify-between gap-x-6 p-3 px-mobileSides xl:px-sides',
				)}
			>
				<div className="[grid-area:logo]">
					<Link className={cn('h3 md:h2 inline-block w-[250px]')} href="/">
						<Image
							src={logo}
							className="inline-block w-[120px] md:w-[250px] xl:w-[350px] invert"
							alt="cash-vision"
						/>
					</Link>
				</div>
				<Navigation />
			</div>
		</Wrapper>
	)
}
