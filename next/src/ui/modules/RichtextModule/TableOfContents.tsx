'use client'

import { useLanguage } from '@/context/LanguageContext'
import Img from '@/ui/Img'
import Link from 'next/link'
import Categories from '../blog/Categories'

export default function TableOfContents({
	blogs,
}: {
	blogs: Sanity.BlogPost[]
}) {
	const { language } = useLanguage()

	return (
		<div className="accordion rounded-lg bg-[#FCF6ED] px-4 py-7 font-dm_Sans">
			<h5 className="text-sm font-black uppercase leading-[1.5em] tracking-[2px] text-[rgba(21,20,57,0.3)]">
				{language === 'en' ? (
					<span>
						You might Also find
						<br /> these interesting
					</span>
				) : (
					<span>
						Je vindt
						<br />
						deze misschien ook interessant
					</span>
				)}
			</h5>

			<ol className="anim-fade-to-b mt-2 flex flex-col items-center justify-center gap-5 leading-tight">
				{blogs.map((blog, index) => (
					<AsideBlogCard key={index} language={language} blog={blog} />
				))}
			</ol>
		</div>
	)
}

function AsideBlogCard({
	language,
	blog,
}: {
	language: String
	blog: Sanity.BlogPost
}) {
	return (
		<Link
			href={blog.metadata.slug.current}
			className="flex h-[120px] w-full items-center justify-center gap-2"
		>
			<div className="h-full w-[60%] p-2">
				<Img
					className="aspect-auto h-full rounded-lg object-cover"
					image={blog.metadata.image}
				/>
			</div>
			<div className="flex h-full w-1/2 flex-col justify-between gap-2 py-2">
				<h3 className="line-clamp-3 text-[14px] leading-relaxed text-darkBlue">
					{language === 'en'
						? blog.metadata.title
						: (blog.metadata as { title_dutch?: string }).title_dutch ||
							blog.metadata.title}
				</h3>
				{blog && blog.categories && blog.categories.length > 0 && (
					<Categories
						className="rounded-sm bg-beige550 px-2 py-[3px] text-[12px] text-black"
						categories={blog.categories.slice(0, 2)}
					/>
				)}
			</div>
		</Link>
	)
}
