import blogBannerImage from '@/assets/book_appointment.png'
import { fetchSanity, groq } from '@/lib/sanity/fetch'
import Banner from '@/ui/Banner'
import TabNavigation from '@/ui/TabNavigation'
import Filtering from './Filtering'
import List from './List'

export default async function BlogList({
	bannerTitle,
	bannerDutchTitle,
	bannerDescription,
	bannerDutchDescription,
	limit = 100,
	displayFilters,
	predefinedFilters,
	tabNavigationFilters,
}: Partial<{
	bannerTitle: string
	bannerDutchTitle: string
	bannerDescription: string
	bannerDutchDescription: string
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

	let strippedTitle = 'blog'

	if (predefinedFilters?.length) {
		const originalTitle = predefinedFilters[0].title

		// Strip out all non-alphanumeric and non-underscore characters
		strippedTitle = originalTitle.replace(/[^a-zA-Z0-9-]/g, '')
	}

	return (
		<div className="flex min-h-screen w-full flex-col items-center">
			<Banner
				imgUrl={blogBannerImage}
				heading={bannerTitle ? bannerTitle : 'Privacy Statement Cash Vision'}
				dutchHeading={bannerDutchTitle}
				subheading={
					bannerDescription
						? bannerDescription
						: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
				}
				dutchSubHeading={bannerDutchDescription}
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
