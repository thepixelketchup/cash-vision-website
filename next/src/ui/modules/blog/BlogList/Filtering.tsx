import { fetchSanity, groq } from '@/lib/sanity/fetch'
import Filter from './Filter'
import css from './Filtering.module.css'
import { cn } from '@/lib/utils'
import MobileFiltering from './MobileFiltering'

export default async function Filtering({
	predefinedFilters,
}: {
	predefinedFilters?: Sanity.BlogCategory[]
}) {
	const categories = await fetchSanity<Sanity.BlogCategory[]>(
		groq`*[
			_type == 'blog.category' &&
			count(*[_type == 'blog.post' && references(^._id)]) > 0
		]|order(title)`,
		{ tags: ['categories'] },
	)

	const filtered = categories?.filter(
		(category) =>
			!predefinedFilters?.length ||
			predefinedFilters.some((filter) => filter._id === category._id),
	)

	filtered.reverse()
	console.log('FILTERS: ', filtered)

	return (
		<>
			<MobileFiltering filtered={filtered} />
			<div
				className={cn(
					css.list,
					'filtering group relative bottom-5 hidden flex-wrap items-center gap-1 rounded-lg bg-lightBrown md:flex',
				)}
			>
				<Filter label="All" />

				{filtered?.map((category, key) => (
					<Filter label={category.title} value={category._id} key={key} />
				))}
			</div>
		</>
	)
}
