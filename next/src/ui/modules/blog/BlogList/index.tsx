import { fetchSanity, groq } from '@/lib/sanity/fetch'
import List from './List'
import { stegaClean } from '@sanity/client/stega'
import { cn } from '@/lib/utils'
import Banner from '@/ui/Banner'
import bannerImg from '../../../../assets/hero.avif'

export default async function BlogList({
	intro,
	layout,
	limit = 100,
	displayFilters,
	predefinedFilters,
}: Partial<{
	intro: any
	layout: 'grid' | 'carousel'
	limit: number
	displayFilters: boolean
	predefinedFilters: Sanity.BlogCategory[]
}>) {
	const posts = await fetchSanity<Sanity.BlogPost[]>(
		groq`*[_type == 'blog.post'][0...$limit]|order(publishDate desc){
			...,
			categories[]->
		}`,
		{
			params: { limit },
			tags: ['posts'],
		},
	)

	return (
		<div className="min-h-screen w-full">
			<Banner
				imgUrl="https://media.istockphoto.com/id/1354201038/vector/money-or-business-or-salary-concept-illustration-with-cartoon-3d-rendered-hand-holding.jpg?s=612x612&w=0&k=20&c=NyNIXtizXiJ2BstPd57pk8DRl7hgMpQfXf4gjgQdP28="
				heading="Privacy Statement Cash Vision"
				subheading="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
			/>
			<List
				posts={posts}
				predefinedFilters={predefinedFilters}
				className={cn(
					'gap-x-6 gap-y-12',
					stegaClean(layout) === 'grid'
						? 'grid md:grid-cols-[repeat(auto-fill,minmax(300px,1fr))]'
						: 'carousel max-xl:full-bleed md:overflow-fade-r pb-4 [--size:320px] max-xl:px-4',
				)}
			/>
		</div>
	)
}
