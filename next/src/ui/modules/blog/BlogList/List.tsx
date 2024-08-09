'use client'

import { categoryStore } from '../store'
import PostPreview from '../PostPreview'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Container from '@/ui/Container'

export default function List({
	posts,
	predefinedFilters,
}: {
	posts: Sanity.BlogPost[]
	predefinedFilters?: Sanity.BlogCategory[]
} & React.HTMLAttributes<HTMLUListElement>) {
	const { selected, reset } = categoryStore()

	useEffect(reset, [usePathname()])

	const filtered = posts
		// filter by predefined filters
		.filter(
			(post) =>
				!predefinedFilters?.length ||
				post.categories?.some((category) =>
					predefinedFilters.some((filter) => filter._id === category._id),
				),
		)
		// filter by selected category
		.filter(
			(post) =>
				selected === 'All' ||
				post.categories?.some((category) => category._id === selected),
		)

	if (!filtered.length) {
		return <div>No posts found...</div>
	}

	return (
		<Container className="my-20">
			<div className="grid gap-10 md:grid-cols-2 lg:gap-10">
				{filtered.slice(0, 2).map((post, index) => (
					<PostPreview key={index} post={post} />
				))}
			</div>
			<div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-10 xl:grid-cols-3">
				{filtered.slice(2, 14).map((post, index) => (
					<PostPreview key={index} post={post} />
				))}
			</div>
		</Container>
	)
}
