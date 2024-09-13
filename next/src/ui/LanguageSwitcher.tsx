'use client'

import dutchFlag from '@/assets/dutch-flag.svg'
import englishFlag from '@/assets/english-flag.svg'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { CgChevronDown, CgChevronUp } from 'react-icons/cg'

type Language = 'en' | 'nl'

const LanguageSwitcher: React.FC = () => {
	const [selectedLanguage, setSelectedLanguage] = useState<Language>('en')
	const [isOpen, setIsOpen] = useState<boolean>(false)
	const dropdownRef = useRef<HTMLDivElement>(null)

	const handleLanguageChange = (language: Language) => {
		setSelectedLanguage(language)
		setIsOpen(false)
		// Add logic to handle language switch (e.g., update URL, call API, etc.)
	}

	// Close the dropdown if clicked outside
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setIsOpen(false)
			}
		}

		document.addEventListener('mousedown', handleClickOutside)

		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [])

	return (
		<div className="relative z-20 inline-block w-[118px]" ref={dropdownRef}>
			<button
				onClick={() => setIsOpen(!isOpen)}
				className="flex items-center space-x-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-black"
			>
				<Image
					src={selectedLanguage === 'en' ? englishFlag : dutchFlag}
					alt={selectedLanguage === 'en' ? 'English' : 'Dutch'}
					width={24}
					height={16}
					className="mr-2"
				/>
				<span>{selectedLanguage.toUpperCase()}</span>
				{isOpen ? <CgChevronUp /> : <CgChevronDown />}
			</button>
			{isOpen && (
				<div className="absolute right-0 mt-2 w-full rounded-lg border border-gray-300 bg-white shadow-lg">
					<button
						onClick={() => handleLanguageChange('en')}
						className="flex w-full items-center space-x-2 rounded-t-lg px-4 py-2 text-left text-black hover:bg-gray-100"
					>
						<Image
							src={englishFlag}
							alt="English"
							width={24}
							height={16}
							className="mr-2"
						/>
						<span>EN</span>
					</button>
					<button
						onClick={() => handleLanguageChange('nl')}
						className="flex w-full items-center space-x-2 overflow-hidden rounded-b-lg px-4 py-2 text-left text-black hover:bg-gray-100"
					>
						<Image
							src={dutchFlag}
							alt="Dutch"
							width={24}
							height={16}
							className="mr-2"
						/>
						<span>NL</span>
					</button>
				</div>
			)}
		</div>
	)
}

export default LanguageSwitcher
