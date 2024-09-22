import blogBannerImage from '@/assets/book_appointment.png'
import { fetchSanity, groq } from '@/lib/sanity/fetch'
import Banner from '@/ui/Banner'
import TabNavigation from '@/ui/TabNavigation'
import Filtering from './Filtering'
import List from './List'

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

	let strippedTitle = 'knowledge-hub'

	if (predefinedFilters?.length) {
		const originalTitle = predefinedFilters[0].title

		// Strip out all non-alphanumeric and non-underscore characters
		strippedTitle = originalTitle.replace(/[^a-zA-Z0-9-]/g, '')

		console.log('Original predefinedFilters[0].title:', originalTitle)
		console.log('Stripped predefinedFilters[0].title:', strippedTitle)
	}

	return (
		<div className="flex min-h-screen w-full flex-col items-center justify-center">
			<Banner
				imgUrl={blogBannerImage}
				heading="Privacy Statement Cash Vision"
				subheading="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
			/>
			<TabNavigation
				baseUrl={`/${strippedTitle}`}
				className="relative bottom-5"
			/>
			{/* <Filtering predefinedFilters={tabNavigationFilters} /> */}
			<div className="h-full w-full px-mobileSides xl:px-sides">
				<List posts={posts} predefinedFilters={predefinedFilters} />
			</div>
		</div>
	)
}
