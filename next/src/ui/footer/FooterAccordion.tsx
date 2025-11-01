'use client'

import React, { useState, useRef, useEffect } from 'react'
import { CgChevronDown, CgChevronUp } from 'react-icons/cg'
import { FooterLinksProps } from '@/types/CustomComponentTypes'
import Link from 'next/link'
import {useLanguage} from "@/context/LanguageContext";

const AccordionItem = ({
	title,
	links,
	isOpen,
	onToggle,
	onClose,
}: FooterLinksProps & {
	isOpen: boolean
	onToggle: () => void
	onClose: () => void
}) => {
	const [height, setHeight] = useState('0px')
	const contentRef = useRef<HTMLUListElement>(null)

	useEffect(() => {
		if (contentRef.current) {
			setHeight(isOpen ? `${contentRef.current.scrollHeight}px` : '0px')
		}
	}, [isOpen])

	return (
		<div className="w-full">
			<h3
				className="flex cursor-pointer items-center justify-between font-medium"
				onClick={onToggle}
			>
				{title}
				<span>{isOpen ? <CgChevronUp /> : <CgChevronDown />}</span>
			</h3>
			<div
				className="overflow-hidden pb-3 transition-all duration-300 ease-in-out"
				style={{ height: height }}
			>
				<ul
					ref={contentRef}
					className={`ml-2 flex flex-col items-start gap-2 py-2 transition-opacity duration-300 ease-in-out ${
						isOpen ? 'opacity-100' : 'opacity-0'
					}`}
				>
					{links.map((link, index) => (
						<Link
							key={index}
							href={link.href}
							target={link.target ? link.target : "_self"}
							className="text-sm"
							onClick={onClose}
						>
							{link.link}
						</Link>
					))}
				</ul>
			</div>
			<hr className="h-[1px] bg-black" />
		</div>
	)
}

const FooterAccordion = () => {
	const [openIndex, setOpenIndex] = useState<number | null>(null)
	const {translations} = useLanguage()

	const footerLinks = translations.footer as Record<string, { link: string; href: string, target?: string }[]>;

	const handleToggle = (index: number) => {
		setOpenIndex(openIndex === index ? null : index)
	}

	const handleClose = () => {
		setOpenIndex(null)
	}

	return (
		<div className="w-full pt-5 lg:hidden">
			<div className="flex w-full flex-col gap-4">
				{Object.keys(footerLinks).map((key, index) => (
					<AccordionItem
						key={index}
						title={key}
						links={footerLinks[key]}
						isOpen={openIndex === index}
						onToggle={() => handleToggle(index)}
						onClose={handleClose}
					/>
				))}
			</div>
		</div>
	)
}

export default FooterAccordion
