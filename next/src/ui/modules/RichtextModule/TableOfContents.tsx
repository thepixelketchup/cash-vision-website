import Img from '@/ui/Img'
import Categories from '../blog/Categories'
import Link from 'next/link'

export default function TableOfContents({
	blogs,
}: {
	blogs: Sanity.BlogPost[]
}) {
	return (
		<div className="accordion rounded-lg bg-[#FCF6ED] px-4 py-7">
			<h5 className="text-sm font-medium uppercase text-[rgba(21,20,57,0.3)]">
				You might Also find these interesting
			</h5>

			<ol className="anim-fade-to-b mt-2 flex flex-col items-center justify-center gap-5 leading-tight">
				{blogs.map((blog, index) => (
					<AsideBlogCard key={index} blog={blog} />
				))}
			</ol>
		</div>
	)
}

function AsideBlogCard({ blog }: { blog: Sanity.BlogPost }) {
	return (
		<Link
			href={blog.metadata.slug.current}
			className="flex h-[150px] w-full items-center justify-center gap-2"
		>
			<div className="h-full w-1/2 p-2">
				<Img
					className="aspect-auto h-full rounded-2xl object-cover"
					image={blog.metadata.image}
					imageWidth={800}
				/>
			</div>
			<div className="flex h-full w-1/2 flex-col gap-2 py-5">
				<h3 className="line-clamp-2 text-[14px]">{blog.metadata.title}</h3>
				<Categories asideBlogs categories={blog.categories} />
			</div>
		</Link>
	)
}
