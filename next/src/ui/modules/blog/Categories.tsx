import { cn } from '@/lib/utils'
import Category from './Category'

export default function Categories({
	asideBlogs,
	categories,
	className,
}: {
	asideBlogs?: boolean
	categories?: Sanity.BlogCategory[]
	className?: string
}) {
	if (!categories?.length) return null

	const customStyling = asideBlogs
		? 'py-[2px] px-1 text-sm rounded-none bg-transparent text-black bg-beige550'
		: null

	return (
		<ul className="flex min-w-[50px] max-w-[200px] flex-wrap gap-2">
			{categories.map((category, key) => (
				<li
					key={key}
					className={cn(
						'bg-categoryBrown rounded-md px-5 py-2 text-sm text-white',
						customStyling,
						className,
					)}
				>
					<Category value={category} label={category.title} />
				</li>
			))}
		</ul>
	)
}
