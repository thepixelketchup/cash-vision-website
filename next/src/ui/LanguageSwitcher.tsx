'use client'

import dutchFlag from '@/assets/dutch-flag.svg'
import englishFlag from '@/assets/english-flag.svg'
import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { CgChevronDown, CgChevronUp } from 'react-icons/cg'

type Language = 'en' | 'nl'

const LanguageSwitcher: React.FC = () => {
	const { language, switchLanguage } = useLanguage()
	const [isOpen, setIsOpen] = useState<boolean>(false)
	const dropdownRef = useRef<HTMLDivElement>(null)

	const handleLanguageChange = (language: Language) => {
		switchLanguage(language)
		setIsOpen(false)
	}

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
		<div
			className="relative z-50 inline-block w-full sm:w-[95px] md:w-[118px] max-sm:w-[120px]"
			ref={dropdownRef}
		>
			{/* Button */}
			<button
				onClick={() => setIsOpen(!isOpen)}
				className="flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-2 text-black"
			>
				<Image
					src={language === 'en' ? englishFlag : dutchFlag}
					alt={language === 'en' ? 'English' : 'Dutch'}
					width={24}
					height={16}
					className="hidden sm:block"
				/>
				<span className="truncate">{language.toUpperCase()}</span>
				{isOpen ? <CgChevronUp /> : <CgChevronDown />}
			</button>

			{/* Dropdown */}
			{isOpen && (
				<div className="absolute right-0 mt-2 w-full max-w-[150px] rounded-lg border border-gray-300 bg-white shadow-lg">
					{/* English Option */}
					<button
						onClick={() => handleLanguageChange('en')}
						className="flex w-full items-center space-x-2 px-4 py-2 text-left text-black hover:bg-gray-100"
					>
						<Image
							src={englishFlag}
							alt="English"
							width={24}
							height={16}
							className="hidden sm:block"
						/>
						<span className="truncate">EN</span>
					</button>

					{/* Dutch Option */}
					<button
						onClick={() => handleLanguageChange('nl')}
						className="flex w-full items-center space-x-2 px-4 py-2 text-left text-black hover:bg-gray-100"
					>
						<Image
							src={dutchFlag}
							alt="Dutch"
							width={24}
							height={16}
							className="hidden sm:block"
						/>
						<span className="truncate">NL</span>
					</button>
				</div>
			)}
		</div>
	)
}

export default LanguageSwitcher
