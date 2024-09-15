'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { CgChevronDown } from 'react-icons/cg'
import CustomButton from './CustomButton'

export type FeaturedFaqType = {
	heading: string
	desc: string
}

const FeaturedFAQ = ({
	faqs,
	category,
}: {
	category: string
	faqs: FeaturedFaqType[]
}) => {
	const [activeIndex, setActiveIndex] = useState<number | null>(null)

	const handleFaqClick = (index: number) => {
		setActiveIndex(activeIndex === index ? null : index)
	}

	return (
		<div className="flex w-full lg:w-3/5 flex-col items-center">
			{faqs.map((faq, index) => (
				<div key={index} className="mb-4 w-full border-b border-brown500">
					<button
						className="flex w-full items-center justify-between py-2 text-left text-base md:text-lg font-medium text-darkBlue"
						onClick={() => handleFaqClick(index)}
					>
						{faq.heading}
						<CgChevronDown
							size={20}
							className={clsx(
								'transition-transform duration-300 ease-in-out',
								activeIndex === index ? 'rotate-180' : 'rotate-0',
							)}
						/>
					</button>
					<div
						className={clsx(
							'overflow-hidden transition-all duration-300 ease-in-out',
							activeIndex === index
								? 'max-h-[200px] opacity-100'
								: 'max-h-0 opacity-0',
						)}
					>
						<div className="px-4 pb-2 text-gray-600">
							<p>{faq.desc}</p>
						</div>
					</div>
				</div>
			))}
			<CustomButton
				type="button"
				text="View All"
				className="w-[200px] rounded-lg"
				href={`/faq/${category}`}
			/>
		</div>
	)
}

export default FeaturedFAQ
