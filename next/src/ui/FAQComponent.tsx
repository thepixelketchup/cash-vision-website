'use client'

import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { FAQItem, staticpagesContent } from '../data'

interface FAQComponentProps {
	category: string
	subcategory?: string
}

const FAQComponent: React.FC<FAQComponentProps> = ({
	category,
	subcategory,
}) => {
	const router = useRouter()
	const { faqItems } = staticpagesContent.faq

	const [openIndex, setOpenIndex] = useState<number | null>(null)

	const handleToggle = (index: number) => {
		setOpenIndex(openIndex === index ? null : index)
	}

	const handleSubcategoryChange = (subcategory: string) => {
		router.push(`/${category}/faq/${subcategory}`)
	}

	const formatSubcategoryName = (name: string) => {
		return name
			.split('-')
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(' ')
	}

	const filteredItems = faqItems.filter(
		(item) =>
			item.category === category &&
			(!subcategory || item.subcategory === subcategory),
	)

	const subcategories = Array.from(
		new Set(
			faqItems
				.filter((item) => item.category === category)
				.map((item) => item.subcategory),
		),
	)

	return (
		<div className="min-h-screen bg-gray-100 p-6">
			<div className="mx-auto max-w-7xl">
				<nav className="mb-4 text-gray-700">
					<ol className="list-reset flex">
						<li>
							<a href={`/${category}/faq`} className="text-blue-600">
								{category.charAt(0).toUpperCase() + category.slice(1)}
							</a>
						</li>
						{subcategory && (
							<>
								<li>
									<span className="mx-2">/</span>
								</li>
								<li>{formatSubcategoryName(subcategory)}</li>
							</>
						)}
					</ol>
				</nav>
				<div className="mb-4">
					<h1 className="text-4xl font-bold text-gray-900">
						{staticpagesContent.faq.title}
					</h1>
					{!subcategory && (
						<div className="mt-2 rounded-lg bg-white p-4 shadow-lg">
							{subcategories.map((subcat) => (
								<div key={subcat} className="mb-2">
									<button
										className="w-full rounded-lg bg-gray-200 px-4 py-2 text-left text-gray-700 focus:outline-none"
										onClick={() => handleSubcategoryChange(subcat)}
									>
										{formatSubcategoryName(subcat)}
									</button>
								</div>
							))}
						</div>
					)}
				</div>
				{subcategory && (
					<div className="rounded-lg bg-white p-4 shadow-lg">
						{filteredItems.map((item: FAQItem, index: number) => (
							<div key={index} className="mb-4 border-b border-gray-200">
								<button
									className="flex w-full justify-between rounded-lg bg-gray-100 px-4 py-2 text-left text-gray-900 focus:outline-none"
									onClick={() => handleToggle(index)}
								>
									<span>{item.heading}</span>
									<span className="ml-4">
										{openIndex === index ? <FiChevronUp /> : <FiChevronDown />}
									</span>
								</button>
								{openIndex === index && (
									<div className="px-4 pb-2 pt-4 text-gray-700">
										{item.content}
									</div>
								)}
							</div>
						))}
					</div>
				)}
			</div>
		</div>
	)
}

export default FAQComponent
