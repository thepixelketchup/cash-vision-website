import { fetchSanity, groq } from '@/lib/sanity/fetch'
import TableOfContents from '@/ui/modules/RichtextModule/TableOfContents'
import { cn } from '@/lib/utils'
import css from './Post.module.css'
import BlogBanner from './BlogBanner'
import BottomBanner from './BottomBanner'
import ProgressBar from '@/ui/ProgressBar'
import LanguageContent from "@/ui/modules/RichtextModule/LanguageContent";

export default async function Post({
	post,
	allBlogs,
}: {
	post: Sanity.BlogPost
	allBlogs: Sanity.BlogPost[]
}) {
	const crumbs = await fetchSanity<Sanity.Page[]>(
		groq`*[_type == 'page' && metadata.slug.current in ['index', 'blog']]{
			title,
			metadata
		}`,
	)

	return (
		<article className="w-full pb-10">
			<ProgressBar />
			<BlogBanner post={post} crumbs={crumbs} />
			<div className="section grid gap-8 px-mobileSides lg:grid-cols-[auto,1fr] lg:px-7">
				<aside className="lg:sticky-below-header mx-auto hidden self-start [--offset:1rem] lg:order-1 lg:block lg:w-[350px]">
					<TableOfContents blogs={allBlogs} />
				</aside>
				<LanguageContent
					value={post as unknown as string}
					className={cn(css.body, 'min-h-screen w-full')}
				>
					<hr />
				</LanguageContent>
			</div>
			<BottomBanner />
		</article>
	)
}
