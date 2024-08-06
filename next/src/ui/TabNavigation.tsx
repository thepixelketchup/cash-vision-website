'use client'

import {
	TabListItemProps,
	TabNavigationProps,
} from '@/types/CustomComponentTypes'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { IoChevronDownOutline, IoChevronUp } from 'react-icons/io5'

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

const TabNavigation: React.FC<TabNavigationProps> = ({ baseUrl }) => {
	const [isOpen, setIsOpen] = useState(false)
	const [currentTabName, setCurrentTabName] = useState('Menu')
	const currentPath = usePathname()

	const toggleMenu = () => setIsOpen(!isOpen)

	useEffect(() => {
		const updateTabName = () => {
			if (currentPath === `${baseUrl}`) setCurrentTabName('All')
			else if (currentPath === `${baseUrl}/tax`)
				setCurrentTabName('Tax Related')
			else if (currentPath === `${baseUrl}/mortgage`)
				setCurrentTabName('Mortgage Related')
			else setCurrentTabName('Menu')
		}
		updateTabName()
	}, [currentPath, baseUrl])

	return (
		<div className="flex flex-col items-center justify-around md:flex-row md:items-center">
			<div className="relative w-[200px] md:hidden">
				<button
					onClick={toggleMenu}
					className="bg-lightBrown flex w-full items-center justify-center rounded-lg px-4 py-2 text-black focus:outline-none"
				>
					<span className="mr-2">{currentTabName}</span>
					{isOpen ? (
						<IoChevronUp className="h-5 w-5" />
					) : (
						<IoChevronDownOutline className="h-5 w-5" />
					)}
				</button>
				{isOpen && (
					<div className="bg-lightBrown absolute left-0 right-0 mt-2 w-[200px] rounded-lg shadow-lg">
						<ul className="flex flex-col space-y-2 p-4">
							<TabListItem baseUrl={baseUrl} path="" label="All" />
							<TabListItem baseUrl={baseUrl} path="/tax" label="Tax Related" />
							<TabListItem
								baseUrl={baseUrl}
								path="/mortgage"
								label="Mortgage Related"
							/>
						</ul>
					</div>
				)}
			</div>
			<div className="bg-lightBrown hidden rounded-lg md:flex md:items-center">
				<ul className="flex space-x-4">
					<TabListItem baseUrl={baseUrl} path="" label="All" />
					<TabListItem baseUrl={baseUrl} path="/tax" label="Tax Related" />
					<TabListItem
						baseUrl={baseUrl}
						path="/mortgage"
						label="Mortgage Related"
					/>
				</ul>
			</div>
		</div>
	)
}

export default TabNavigation
