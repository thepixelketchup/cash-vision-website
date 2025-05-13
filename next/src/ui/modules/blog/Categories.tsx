'use client'

import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'
import Category from './Category'

export default function Categories({
	categories,
	className,
}: {
	categories?: Sanity.BlogCategory[]
	className?: string
}) {
	const { language } = useLanguage()

	if (!categories?.length) return null

	return (
		<ul className="flex min-w-[50px] flex-wrap gap-2">
			{categories &&
				categories.length > 0 &&
				categories.map((category, key) => (
					<li
						key={key}
						className={cn(
							'rounded-md bg-categoryBrown px-5 py-2 text-sm text-white',
							className,
						)}
					>
						{category && (
							<Category
								value={category}
								label={
									language === 'nl' ? category.title_dutch : category.title
								}
							/>
						)}
					</li>
				))}
		</ul>
	)
}
