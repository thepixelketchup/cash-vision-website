'use client'

import { useEffect, useRef, useState } from 'react'
import { IoChevronDownOutline, IoChevronUp } from 'react-icons/io5'
import { staticPagesContent } from '../data/index'
import {
	FAQAccordionProps,
	FAQCategory,
	FAQData,
} from '../types/CustomComponentTypes'
import { useLanguage } from '@/context/LanguageContext'

const FAQAccordion: React.FC<FAQAccordionProps> = ({ category }) => {
	const [openIndexes, setOpenIndexes] = useState<{ [key: string]: boolean }>({})
	const { translations } = useLanguage()
	const faqData: FAQData = translations.faq

	const handleToggle = (index: string) => {
		setOpenIndexes((prevOpenIndexes) => ({
			...prevOpenIndexes,
			[index]: !prevOpenIndexes[index],
		}))
	}

	const renderFAQItems = (categoryData: FAQCategory, categoryName: string) => {
		return Object.keys(categoryData).map((subCategory, subIndex) => {
			const section = categoryData[subCategory]

			// Check if the section is an array (i.e., FAQItem[])
			if (Array.isArray(section)) {
				return (
					<div key={subIndex} className="mb-4 rounded-lg bg-blue-50 p-4">
						<div className="mb-2 flex items-center justify-between">
							<h2 className="text-xl font-semibold capitalize">
								{subCategory.replace('-', ' ')}
							</h2>
						</div>
						<hr className="mb-4" />
						{section.map((item, index) => {
							const itemIndex = `${categoryName}-${subCategory}-${index}`
							const contentRef = useRef<HTMLDivElement>(null)
							const [height, setHeight] = useState('0px')
							const isOpen = openIndexes[itemIndex]

							useEffect(() => {
								if (contentRef.current) {
									setHeight(isOpen ? `${contentRef.current.scrollHeight}px` : '0px')
								}
							}, [isOpen])

							return (
								<div key={itemIndex} className="mb-1">
									<div
										className="flex w-full cursor-pointer flex-col items-start py-2 text-left focus:outline-none"
										onClick={() => handleToggle(itemIndex)}
									>
										<div className="flex w-full items-center justify-between">
											<p className="font-medium text-gray-700">{item.heading}</p>
											{isOpen ? (
												<IoChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
											) : (
												<IoChevronDownOutline className="h-5 w-5 text-gray-500 flex-shrink-0" />
											)}
										</div>
										<div
											ref={contentRef}
											className={`transition-height overflow-hidden duration-300 ease-in-out`}
											style={{
												maxHeight: height,
												opacity: isOpen ? 1 : 0,
												transition: 'max-height 0.3s ease, opacity 0.3s ease',
											}}
										>
											<div className="py-2">
												<p className="text-gray-600">{item.content}</p>
											</div>
										</div>
									</div>
									<hr className="border-gray-300" />
								</div>
							)
						})}
					</div>
				)
			}

			// If it's not an array, it's the title or subtitle (string), so skip rendering it as FAQ items
			return null
		})
	}

	return (
		<div className="mx-auto w-full max-w-3xl">
			{category === 'all' && (
				<>
					{renderFAQItems(faqData.tax, 'tax')}
					{renderFAQItems(faqData.mortgage, 'mortgage')}
				</>
			)}
			{category !== 'all' && renderFAQItems(faqData[category], category)}
		</div>
	)
}

export default FAQAccordion
