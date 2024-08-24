import { fetchSanity, groq } from '@/lib/sanity/fetch'
import List from './List'
import Banner from '@/ui/Banner'
import Filtering from './Filtering'

export default async function BlogList({
	limit = 100,
	displayFilters,
	predefinedFilters,
	tabNavigationFilters,
}: Partial<{
	limit: number
	displayFilters: boolean
	predefinedFilters: Sanity.BlogCategory[]
	tabNavigationFilters: Sanity.BlogCategory[]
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
				imgUrl="https://images.unsplash.com/photo-1485113771930-4e8b61c60d64?q=80&w=2970&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
				heading="Privacy Statement Cash Vision"
				subheading="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
			/>
			<Filtering predefinedFilters={tabNavigationFilters} />
			<div className="h-full w-full px-mobileSides lg:px-sides">
				<List posts={posts} predefinedFilters={predefinedFilters} />
			</div>
		</div>
	)
}
