'use client'

import { useState } from 'react'
import Link from 'next/link'

const headerMenu = [
	{
		text: 'Home',
		href: '/',
	},
	{
		text: 'About Us',
		href: '/about-us',
	},
	{
		text: 'Tax',
		href: '/tax',
	},
	{
		text: 'Mortgage',
		href: '/mortgage',
	},
	{
		text: 'Make an Appointment',
		href: '/book-appointment',
	},
	{
		text: 'Knowledge Hub',
		href: '/knowledge-hub',
	},
	{
		text: 'News',
		href: '/news',
	},
	{
		text: 'Webinars',
		href: '/webinars',
	},
	{
		text: 'Contact Us',
		href: '/contact-us',
	},
	{
		text: 'Governance',
		href: '/governance',
	},
]

export default function Menu() {
	const [isOpen, setIsOpen] = useState(false)

	const toggleMenu = () => {
		setIsOpen(!isOpen)
	}

	return (
		<nav className="relative flex items-center justify-between max-md:flex-col">
			<button
				className="bg-gray-800 p-2 text-white md:hidden"
				onClick={toggleMenu}
				aria-label="Toggle menu"
			>
				{isOpen ? 'Close' : 'Menu'}
			</button>

			<div
				className={`${
					isOpen ? 'block' : 'hidden'
				} absolute left-0 top-full w-full bg-white md:static md:flex md:w-auto md:gap-x-5 md:gap-y-2 md:bg-transparent`}
			>
				{headerMenu.map((link, index) => (
					<Link key={index} href={link.href}>
						<p
							className="block p-4 md:inline-block md:p-0"
							onClick={() => setIsOpen(false)}
						>
							{link.text}
						</p>
					</Link>
				))}
			</div>
		</nav>
	)
}
