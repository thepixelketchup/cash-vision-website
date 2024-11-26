'use client'

import { cn } from '@/lib/utils'
import {
	TabListItemProps,
	TabNavigationProps,
} from '@/types/CustomComponentTypes'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { IoChevronDownOutline, IoChevronUp } from 'react-icons/io5'
import {useLanguage} from "@/context/LanguageContext";

const TabListItem: React.FC<TabListItemProps> = ({ baseUrl, path, label }) => {
	const currentPath = usePathname()
	const fullPath = `${baseUrl}${path}`

	return (
		<li
			className={`min-w-[75px] rounded-lg text-center md:min-w-[150px] ${currentPath === fullPath ? 'bg-darkBrown text-white' : 'bg-transparent text-black'}`}
		>
			<Link href={fullPath} className="block px-4 py-2">
				{label}
			</Link>
		</li>
	)
}

const TabNavigation: React.FC<TabNavigationProps> = ({
	baseUrl,
	className,
}) => {

	const {translations, language} = useLanguage();

	const [isOpen, setIsOpen] = useState(false)
	const [currentTabName, setCurrentTabName] = useState('Menu')
	const currentPath = usePathname()

	const toggleMenu = () => setIsOpen(!isOpen)

	useEffect(() => {
		const updateTabName = () => {
			if (currentPath === `${baseUrl}`) setCurrentTabName(translations.tabNavigationLabels.All)
			else if (currentPath === `${baseUrl}/tax`) setCurrentTabName(translations.tabNavigationLabels.Tax)
			else if (currentPath === `${baseUrl}/mortgage`)
				setCurrentTabName(translations.tabNavigationLabels.Mortgage)
			else setCurrentTabName('Menu')
		}
		updateTabName()
	}, [currentPath, baseUrl, language])

	return (
		<div
			className={cn(
				'flex flex-col items-center justify-around md:flex-row md:items-center',
				className,
			)}
		>
			<div className="relative w-[200px] md:hidden">
				<button
					onClick={toggleMenu}
					className="flex w-full items-center justify-center rounded-lg bg-lightBrown px-4 py-2 text-black focus:outline-none"
				>
					<span className="mr-2">{currentTabName}</span>
					{isOpen ? (
						<IoChevronUp className="h-5 w-5" />
					) : (
						<IoChevronDownOutline className="h-5 w-5" />
					)}
				</button>
				{isOpen && (
					<div className="absolute left-0 right-0 mt-2 w-[200px] rounded-lg bg-lightBrown shadow-lg">
						<ul className="flex flex-col space-y-2 p-4">
							<TabListItem baseUrl={baseUrl} path="" label={translations.tabNavigationLabels.All} />
							<TabListItem baseUrl={baseUrl} path="/tax" label={translations.tabNavigationLabels.Tax} />
							<TabListItem
								baseUrl={baseUrl}
								path="/mortgage"
								label={translations.tabNavigationLabels.Mortgage}
							/>
						</ul>
					</div>
				)}
			</div>
			<div className="hidden rounded-lg bg-lightBrown md:flex md:items-center">
				<ul className="flex space-x-4">
					<TabListItem baseUrl={baseUrl} path="" label={translations.tabNavigationLabels.All} />
					<TabListItem baseUrl={baseUrl} path="/tax" label={translations.tabNavigationLabels.Tax} />
					<TabListItem baseUrl={baseUrl} path="/mortgage" label={translations.tabNavigationLabels.Mortgage} />
				</ul>
			</div>
		</div>
	)
}

export default TabNavigation
