import { cn } from '@/lib/utils'
import Category from './Category'

export default function Categories({
	categories,
	className,
}: {
	categories?: Sanity.BlogCategory[]
	className?: string
}) {
	if (!categories?.length) return null

	return (
		<ul className="flex min-w-[50px] max-w-[200px] flex-wrap gap-2">
			{categories.map((category, key) => (
				<li
					key={key}
					className={cn(
						'rounded-md bg-categoryBrown px-5 py-2 text-sm text-white',
						className,
					)}
				>
					<Category value={category} label={category.title} />
				</li>
			))}
		</ul>
	)
}
