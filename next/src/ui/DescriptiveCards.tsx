'use client'

import { cn } from '@/lib/utils'
import React, { useState } from 'react'

interface DescriptiveCardProps {
	title: string
	description: string
}

const DescriptiveCard: React.FC<DescriptiveCardProps> = ({
	title,
	description,
}) => {
	const [isOpen, setIsOpen] = useState<boolean>(false)

	const toggleCard = () => {
		setIsOpen((prev) => !prev)
	}

	return (
		<div
			className={cn(
				'min-w-[250px] cursor-pointer rounded-lg bg-white p-4 shadow-md transition-all duration-300 xl:min-w-[330px]',
			)}
			onClick={toggleCard}
			aria-expanded={isOpen}
			role="button"
			tabIndex={0}
		>
			<div className="flex items-center justify-between">
				<h2 className="text-md font-semibold text-gray-800 sm:text-xl">
					{title}
				</h2>
				<span className="text-gray-600">{isOpen ? '-' : '+'}</span>
			</div>
			{isOpen && (
				<div className="mt-4">
					<hr className="border-brown500" />
					<p className="mt-2 text-gray-700">{description}</p>
				</div>
			)}
		</div>
	)
}

export default DescriptiveCard
