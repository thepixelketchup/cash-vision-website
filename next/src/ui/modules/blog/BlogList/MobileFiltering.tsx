'use client'

import { useState } from 'react'
import { IoChevronDownOutline, IoChevronUp } from 'react-icons/io5'
import Filter from './Filter'

const MobileFiltering = ({ filtered }: { filtered: any }) => {
	const [isOpen, setIsOpen] = useState<boolean>(false)
	const [currentTabName, setCurrentTabName] = useState<string>('')

	const handleFilterClick = (label: string) => {
		setCurrentTabName(label)
		setIsOpen(false)
	}

	return (
		<div className="relative z-20 bottom-5 w-[200px] md:hidden">
			<button
				onClick={() => setIsOpen(!isOpen)}
				className="flex w-full items-center justify-center rounded-lg bg-lightBrown px-4 py-2 text-black focus:outline-none"
			>
				<span className="mr-2">
					{currentTabName.length > 0 ? currentTabName : 'All'}
				</span>
				{isOpen ? (
					<IoChevronUp className="h-5 w-5" />
				) : (
					<IoChevronDownOutline className="h-5 w-5" />
				)}
			</button>
			{isOpen && (
				<div className="absolute left-0 right-0 mt-2 w-[200px] rounded-lg bg-lightBrown shadow-lg">
					<ul className="flex flex-col space-y-2 p-4">
						<Filter label="All" value="All" setTab={handleFilterClick} />
						{filtered?.map((category: any, key: any) => (
							<Filter
								label={category.title}
								value={category._id}
								setTab={handleFilterClick}
								key={key}
							/>
						))}
					</ul>
				</div>
			)}
		</div>
	)
}

export default MobileFiltering
