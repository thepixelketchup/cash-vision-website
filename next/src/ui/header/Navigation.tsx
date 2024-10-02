'use client'

import { useLanguage } from '@/context/LanguageContext'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { AiOutlineMenu } from 'react-icons/ai'
import { IoClose } from 'react-icons/io5'
import CustomButton from '../CustomButton'
import LanguageSwitcher from '../LanguageSwitcher'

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
			<ul className="z-20 hidden list-none items-center justify-center gap-5 text-sm lg:flex xl:text-base">
				{translations.headerMenu.map((link, index) => (
					<li key={index}>
						<Link href={link.href}>{link.text}</Link>
					</li>
				))}
				<CustomButton
					type="button"
					text={translations.headerCTA}
					href="/book-appointment"
					className="rounded-lg"
				/>
				{/*<LanguageSwitcher />*/}
			</ul>
		</>
	)
}

function MobileNavigation() {
	const { translations } = useLanguage()

	const [showLinks, setShowLinks] = useState<boolean>(false)
	const [clicked, setClicked] = useState<boolean>(false)

	return (
		<div className="z-20 flex items-center gap-4 text-right text-sm lg:hidden xl:text-base">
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
						<ul className="absolute left-0 right-0 top-24 z-10 mx-5 flex list-none flex-col items-center justify-center rounded border border-gray-100 bg-white p-3 shadow-xl">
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
			{/*<LanguageSwitcher />*/}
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
