import { fetchSanity, groq } from '@/lib/sanity/fetch'
import List from './List'
import { stegaClean } from '@sanity/client/stega'
import { cn } from '@/lib/utils'
import Banner from '@/ui/Banner'
import TabNavigation from '@/ui/TabNavigation'

export default async function BlogList({
	layout,
	limit = 100,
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
		<div className="flex min-h-screen w-full flex-col items-center justify-center">
			<Banner
				imgUrl="https://media.istockphoto.com/id/1354201038/vector/money-or-business-or-salary-concept-illustration-with-cartoon-3d-rendered-hand-holding.jpg?s=612x612&w=0&k=20&c=NyNIXtizXiJ2BstPd57pk8DRl7hgMpQfXf4gjgQdP28="
				heading="Privacy Statement Cash Vision"
				subheading="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
			/>
			<TabNavigation baseUrl="/blog" className="relative bottom-5" />
			<List posts={posts} predefinedFilters={predefinedFilters} />
		</div>
	)
}
