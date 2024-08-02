import { formatSubcategoryName } from '@/lib/utils'
import { FAQComponentProps } from '@/types/FaqTypes'
import Link from 'next/link'
import React from 'react'

const Breadcrumbs: React.FC<FAQComponentProps> = ({
	category,
	subcategory,
}) => {
	return (
		<div className="mb-4 text-gray-700">
			<ol className="list-reset flex">
				<li>
					<Link href={`/${category}/faq`} className="text-blue-600">
						{category.charAt(0).toUpperCase() + category.slice(1)}
					</Link>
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
		</div>
	)
}

export default Breadcrumbs
