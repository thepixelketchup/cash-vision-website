'use client'

import React, { useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
const Breadcrumbs = dynamic(() => import('./Breadcrumbs'))
import { staticPagesContent } from '../data'
import Link from 'next/link'
import { formatSubcategoryName } from '@/lib/utils'
import { FAQComponentProps, FAQItem } from '@/types/FaqTypes'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa6'

const FAQComponent: React.FC<FAQComponentProps> = ({
	category,
	subcategory,
}) => {
	const faqItems = useMemo(() => staticPagesContent.faq.faqItems, [])

	const [openIndex, setOpenIndex] = useState<number | null>(null)

	const handleToggle = (index: number) => {
		setOpenIndex(openIndex === index ? null : index)
	}

	const filteredItems = faqItems.filter(
		(item) =>
			item.category === category &&
			(!subcategory || item.subcategory === subcategory),
	)

	const subcategories = useMemo(
		() =>
			faqItems
				.filter((item) => item.category === category)
				.map((item) => item.subcategory),
		[faqItems, category],
	)

	return (
		<div className="min-h-screen bg-gray-100 p-6">
			<div className="mx-auto max-w-7xl">
				<Breadcrumbs category={category} subcategory={subcategory} />
				<div className="mb-4">
					<h1 className="text-4xl font-bold text-gray-900">
						{staticPagesContent.faq.title}
					</h1>
					{!subcategory && (
						<FAQContainer>
							{subcategories.map((subcat, index) => (
								<div key={index} className="mb-2">
									<Link href={`/${category}/faq/${subcat}`}>
										<FaqButton>{formatSubcategoryName(subcat)}</FaqButton>
									</Link>
								</div>
							))}
						</FAQContainer>
					)}
				</div>
				{subcategory && (
					<FAQContainer>
						{filteredItems.map((item: FAQItem, index: number) => (
							<div key={index} className="mb-4 border-b border-gray-200">
								<FaqButton onClick={() => handleToggle(index)}>
									<span>{item.heading}</span>
									<span className="ml-4">
										{openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
									</span>
								</FaqButton>
								{openIndex === index && (
									<div className="p-4 pb-2 text-gray-700">{item.content}</div>
								)}
							</div>
						))}
					</FAQContainer>
				)}
			</div>
		</div>
	)
}

export default FAQComponent

function FaqButton({
	children,
	onClick,
}: {
	children: React.ReactNode
	onClick?: () => void
}) {
	return (
		<button
			className="flex w-full justify-between rounded-lg bg-gray-100 px-4 py-2 text-left text-gray-800 focus:outline-none"
			onClick={onClick}
		>
			{children}
		</button>
	)
}

function FAQContainer({ children }: { children: React.ReactNode }) {
	return (
		<div className="mt-2 rounded-lg bg-white p-4 shadow-lg">{children}</div>
	)
}
