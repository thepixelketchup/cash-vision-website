'use client'

import { useLanguage } from '@/context/LanguageContext'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import CustomButton from '../CustomButton'
import LanguageSwitcher from "@/ui/LanguageSwitcher";

export default function Menu() {
	return (
		<>
			<DesktopNavigation />
			<MobileNavigation />
		</>
	)
}

function DesktopNavigation() {
	const { translations } = useLanguage()
	return (
		<>
			<ul className="z-20 hidden list-none items-center justify-center gap-7 text-sm xl:flex xl:text-base">
				{translations.headerMenu.map((link, index) => (
					<li key={index} className="relative group">
						<Link href={link.href}>{link.text}</Link>
						<span className="absolute h-1 left-0 w-0 -bottom-1 rounded-full bg-brown500 transition-all duration-75 ease-in group-hover:w-full"></span>
					</li>
				))}
				<CustomButton
					type="button"
					text={translations.headerCTA}
					href="/book-appointment"
					className="rounded-lg"
				/>
				<LanguageSwitcher />
			</ul>
		</>
	)
}

function MobileNavigation() {
	const { translations } = useLanguage()

	const [showLinks, setShowLinks] = useState<boolean>(false)
	const [clicked, setClicked] = useState<boolean>(false)

	// Ref to detect clicks outside the menu
	const menuRef = useRef<HTMLDivElement>(null)

	// Close the menu when clicking, scrolling, or dragging outside
	useEffect(() => {
		function handleInteraction(event: Event) {
			if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
				setShowLinks(false)
				setClicked(false)
			}
		}

		// Add event listeners for clicks, touchstart, and scroll
		document.addEventListener('mousedown', handleInteraction)
		document.addEventListener('touchstart', handleInteraction)
		document.addEventListener('scroll', handleInteraction)

		// Cleanup the event listeners
		return () => {
			document.removeEventListener('mousedown', handleInteraction)
			document.removeEventListener('touchstart', handleInteraction)
			document.removeEventListener('scroll', handleInteraction)
		}
	}, [])

	return (
		<div ref={menuRef} className="z-20 flex items-center gap-4 text-right text-sm xl:hidden xl:text-base">
			<div>
				{showLinks ? (
					<>
						<button
							className="rounded-full p-1"
							onClick={() => {
								setShowLinks(false)
								setClicked(false)
							}}
						>
							<MenuIcon clicked={clicked} />
						</button>
						<ul className="absolute left-[10px] right-[10px] sm:left-[50px] sm:right-[50px] md:left-0 md:right-0 top-20 md:top-28 z-10 mx-5 flex list-none flex-col items-center justify-center rounded border border-gray-100 bg-white p-3 shadow-xl">
							{translations.headerMenu.map((link, index) => (
								<li
									key={index}
									className="w-full rounded-lg py-2 text-center uppercase text-black transition-all duration-100 ease-in-out hover:bg-[rgba(0,0,0,0.05)] active:bg-[rgba(0,0,0,0.1)]"
								>
									<Link
										href={link.href}
										onClick={() => {
											setShowLinks(false)
											setClicked(false)
										}}
									>
										{link.text}
									</Link>
								</li>
							))}
							<CustomButton
								type="button"
								text={translations.headerCTA}
								className="w-full sm:w-[220px] rounded-lg"
								href="/book-appointment"
								onClick={() => setClicked(false)}
							/>
						</ul>
					</>
				) : (
					<button
						className="rounded-full p-1"
						onClick={() => {
							setShowLinks(true)
							setClicked(true)
						}}
					>
						<MenuIcon clicked={clicked} />
					</button>
				)}
			</div>
			<LanguageSwitcher />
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
