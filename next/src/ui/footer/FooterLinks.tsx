'use client'

import { cn } from '@/lib/utils'
import { FooterLinksProps } from '@/types/CustomComponentTypes'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { CgChevronDown, CgChevronUp } from 'react-icons/cg'

export default function FooterLinks({ links, title }: FooterLinksProps) {
	const [isOpen, setIsOpen] = useState<boolean>(false)
	const [isMobile, setIsMobile] = useState<boolean>(false)
	const [dropUp, setDropUp] = useState<boolean>(false)
	const dropdownRef = useRef<HTMLDivElement>(null)
	const headerRef = useRef<HTMLHeadingElement>(null)

	useEffect(() => {
		const mediaQuery = window.matchMedia('(min-width: 768px)')

		const handleChange = (e: MediaQueryListEvent) => {
			setIsMobile(!e.matches)
			if (e.matches) setIsOpen(false)
		}

		setIsMobile(!mediaQuery.matches)

		mediaQuery.addEventListener('change', handleChange)
		return () => mediaQuery.removeEventListener('change', handleChange)
	}, [])

	useEffect(() => {
		if (isOpen && dropdownRef.current && headerRef.current) {
			const dropdownRect = dropdownRef.current.getBoundingClientRect()
			const headerRect = headerRef.current.getBoundingClientRect()
			const spaceBelow = window.innerHeight - headerRect.bottom
			const spaceAbove = headerRect.top

			if (
				spaceBelow < dropdownRect.height &&
				spaceAbove > dropdownRect.height
			) {
				setDropUp(true)
			} else {
				setDropUp(false)
			}
		}
	}, [isOpen])

	return (
		<div className="relative flex flex-col items-start gap-5">
			<h2
				ref={headerRef}
				className="flex cursor-pointer items-center text-base font-normal"
				onClick={() => isMobile && setIsOpen((prev) => !prev)}
			>
				{title}
				{isMobile && (!isOpen ? <CgChevronDown /> : <CgChevronUp />)}
			</h2>
			<div
				ref={dropdownRef}
				className={cn(
					'flex flex-col items-start gap-3 transition-all duration-300',
					isMobile && isOpen ? 'flex' : 'hidden',
					!isMobile
						? 'flex'
						: 'shadow-footer absolute right-0 z-20 min-w-[160px] rounded-lg bg-white p-3',
					dropUp ? 'bottom-full mb-2' : 'top-6',
				)}
			>
				{links.map((link, index) => (
					<Link key={index} href={link.href} className="text-left text-[14px]">
						{link.link}
					</Link>
				))}
			</div>
		</div>
	)
}
