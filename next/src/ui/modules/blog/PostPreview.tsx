"use client"

import processUrl from '@/lib/processUrl'
import Img from '@/ui/Img'
import Date from '@/ui/Date'
import { cn } from '@/lib/utils'
import {useRouter} from 'next/navigation'
import {useEffect} from "react";

export default function PostPreview({ post, pathname }: { post: Sanity.BlogPost, pathname:string }) {
	const router = useRouter();

	useEffect(()=>{
		window.localStorage.setItem("pathname", pathname)
	},[])

	function handleNavigation(){
		router.push(processUrl(post, { base: false }))
		window.localStorage.setItem("pathname", pathname)
	}

	return (
		<div
			className="w-full group block space-y-2 cursor-pointer"
			onClick={()=>handleNavigation()}
		>
			<figure className="aspect-square overflow-hidden rounded-lg bg-ink/5">
				<Img
					className="aspect-square w-full rounded-lg object-cover transition-[filter,transform] group-hover:scale-105"
					image={post.metadata.image}
					imageWidth={800}
				/>
			</figure>
			<PreviewCategories categories={post.categories} />
			<div className="font-semibold md:text-lg group-hover:underline">{post.metadata.title}</div>
			<div className="flex flex-wrap gap-x-4">
				<Date value={post.publishDate} />
			</div>
		</div>
	)
}

function PreviewCategories({
	asideBlogs,
	categories,
}: {
	asideBlogs?: boolean
	categories?: Sanity.BlogCategory[]
}) {
	if (!categories?.length) return null

	const customStyling = asideBlogs
		? 'p-0 text-sm bg-transparent text-[rgba(21,20,57,0.3)]'
		: null

	return (
		<ul className="flex flex-wrap gap-2">
			{categories.map((category, key) => (
				<li key={key} className={cn('text-md flex text-black', customStyling)}>
					<PreviewCategory value={category} label={category.title} />
				</li>
			))}
		</ul>
	)
}

function PreviewCategory({
									 value,
									 label,
								 }: {
	value?: Sanity.BlogCategory
	label?: string
}) {
	return (
		<div>
			{`${label && label[0].toUpperCase() + label.slice(1)}` ||
				`${value?.title && value?.title[0] + value?.title.slice(1)}`}
		</div>
	)
}
