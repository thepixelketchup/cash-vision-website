import Category from './Category'

export default function Categories({
	categories,
}: {
	categories?: Sanity.BlogCategory[]
}) {
	if (!categories?.length) return null

	return (
		<ul className="flex max-w-[250px] flex-wrap items-center justify-center gap-2">
			{categories.map((category, key) => (
				<li
					key={key}
					className="rounded bg-stone-950 px-2 py-1 text-sm text-white"
				>
					<Category value={category} label={category.title} />
				</li>
			))}
		</ul>
	)
}
