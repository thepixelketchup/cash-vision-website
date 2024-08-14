import Date from '@/ui/Date'
import Categories from './Categories'
import client from '@/lib/sanity/client'
import { useNextSanityImage } from 'next-sanity-image'
import Breadcrumbs from '../Breadcrumbs'

const BlogBanner = ({
	post,
	crumbs,
}: {
	post: Sanity.BlogPost
	crumbs: Sanity.Page[]
}) => {
	const imageProps = useNextSanityImage(client, post.metadata.image ?? null)

	return (
		<header
			className="flex h-[60vh] items-center justify-center md:p-10"
			style={{
				background: imageProps?.src
					? `linear-gradient(103.71deg, rgba(247, 232, 211, 0.7) 32.55%, transparent), url(${imageProps.src})`
					: 'linear-gradient(103.71deg, rgba(247, 232, 211, 0.7) 32.55%, transparent)',
				backgroundSize: imageProps?.src ? 'cover' : undefined,
				backgroundPosition: 'center',
				backgroundRepeat: 'no-repeat',
				minHeight: '60vh',
				overflow: 'hidden',
			}}
		>
			<div className="container flex h-full flex-col justify-around">
				<Breadcrumbs
					crumbs={
						crumbs?.map((crumb) => ({
							type: 'internal',
							internal: crumb,
						})) as Omit<Sanity.Link[], '_type' | 'label'>
					}
				/>
				<div className="flex h-full flex-col flex-wrap justify-center gap-x-4">
					<Date value={post.publishDate} />
					<h1 className="w-[500px] text-[50px] font-semibold leading-snug">
						{post.metadata.title.split(':')[0]}:
						<br />
						{post.metadata.title.split(':')[1]}
					</h1>
					<Categories categories={post.categories} />
				</div>
			</div>
		</header>
	)
}

export default BlogBanner
