import { cn } from '@/lib/utils'
import Category from './Category'

export default function Categories({
	asideBlogs = false,
	categories,
}: {
	asideBlogs: boolean
	categories?: Sanity.BlogCategory[]
}) {
	if (!categories?.length) return null

	const customStyling = asideBlogs ? 'p-2 text-[10px]' : null

	return (
		<ul className="flex min-w-[50px] max-w-[200px] flex-wrap gap-2">
			{categories.map((category, key) => (
				<li
					key={key}
					className={cn(
						'text-md rounded-md bg-stone-950 px-5 py-2 text-white',
						customStyling,
					)}
				>
					<Category value={category} label={category.title} />
				</li>
			))}
		</ul>
	)
}
