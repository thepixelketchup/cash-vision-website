'use client'

import { useState } from 'react'
import Link from 'next/link'
import CustomButton from '../CustomButton'
import { IoClose } from 'react-icons/io5'
import { AiOutlineMenu } from 'react-icons/ai'

const headerMenu = [
	{
		text: 'Tax',
		href: '/tax',
	},
	{
		text: 'Mortgage',
		href: '/mortgage',
	},
	{
		text: 'About Us',
		href: '/about-us',
	},
	{
		text: 'Knowledge Hub',
		href: '/knowledge-hub',
	},
	{
		text: 'News',
		href: '/news',
	},
]

export default function Menu() {
	return (
		// <nav className="flex items-center justify-between max-md:flex-col">
		// 	<div className="absolute left-0 top-full w-full gap-5 bg-white md:static md:flex md:w-auto md:items-center md:justify-center md:gap-x-5 md:gap-y-2 md:bg-transparent">
		// 		{headerMenu.map((link, index) => (
		// 			<Link key={index} href={link.href}>
		// 				<p className="block p-4 md:inline-block md:p-0">{link.text}</p>
		// 			</Link>
		// 		))}
		// 		<CustomButton type="button" text="Book an Appointment" />
		// 	</div>
		// </nav>
		<>
			<DesktopNavigation />
			<MobileNavigation />
		</>
	)
}

function DesktopNavigation() {
	return (
		<ul className="hidden list-none items-center justify-center gap-5 lg:flex">
			{headerMenu.map((link, index) => (
				<li key={index}>
					<Link href={link.href}>{link.text}</Link>
				</li>
			))}
			<CustomButton type="button" text="Book an Appointment" />
		</ul>
	)
}

function MobileNavigation() {
	const [showLinks, setShowLinks] = useState<boolean>(false)
	const [clicked, setClicked] = useState<boolean>(false)

	return (
		<div className="text-right lg:hidden">
			{showLinks ? (
				<>
					<button
						className="rounded-full p-1 hover:bg-[rgba(0,0,0,0.05)] active:bg-[rgba(0,0,0,0.1)]"
						onClick={() => {
							setClicked(!clicked)
							setShowLinks(!showLinks)
						}}
					>
						<MenuIcon clicked={clicked} />
					</button>
					<ul className="absolute left-0 right-0 top-20 z-10 mx-5 flex list-none flex-col items-center justify-center rounded border border-gray-100 p-3 shadow-xl backdrop-blur-sm">
						{headerMenu.map((link, index) => (
							<li
								key={index}
								className="w-full rounded-lg py-2 text-center uppercase text-white transition-all duration-100 ease-in-out hover:bg-[rgba(0,0,0,0.05)] active:bg-[rgba(0,0,0,0.1)]"
							>
								<Link href={link.href} onClick={() => setShowLinks(false)}>
									{link.text}
								</Link>
							</li>
						))}
						<CustomButton
							type="button"
							text="Book an Appointment"
							className="w-full"
						/>
					</ul>
				</>
			) : (
				<button
					className="rounded-full p-1 hover:bg-[rgba(0,0,0,0.05)] active:bg-[rgba(0,0,0,0.1)]"
					onClick={() => {
						setClicked(!clicked)
						setShowLinks(!showLinks)
					}}
				>
					<MenuIcon clicked={clicked} />
				</button>
			)}
		</div>
	)
}

function MenuIcon({ clicked }: { clicked: boolean }) {
	return (
		<div className={`center ${clicked ? 'clicked' : ''}`}>
			<div></div>
		</div>
	)
}
