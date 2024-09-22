'use client'

import Container from '@/ui/Container'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import PostPreview from '../PostPreview'
import { categoryStore } from '../store'

export default function List({
	posts,
	predefinedFilters,
}: {
	posts: Sanity.BlogPost[]
	predefinedFilters?: Sanity.BlogCategory[]
}) {
	const { selected, reset } = categoryStore()

	useEffect(reset, [usePathname()])

	const filtered = posts
		// filter by predefined filters
		.filter(
			(post) =>
				!predefinedFilters?.length ||
				predefinedFilters.every((filter) =>
					post.categories?.some((category) => filter._id === category._id),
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
		<Container className="my-10">
			<div className="grid gap-10 md:grid-cols-2 lg:gap-10 xl:grid-cols-3">
				{filtered.map((post, index) => (
					<PostPreview key={index} post={post} />
				))}
			</div>
		</Container>
	)
}
