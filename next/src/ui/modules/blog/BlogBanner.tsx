'use client'

import Date from '@/ui/Date'
import Categories from './Categories'
import client from '@/lib/sanity/client'
import { useNextSanityImage } from 'next-sanity-image'
import Breadcrumbs from '../Breadcrumbs'
import Image from 'next/image'

const BlogBanner = ({
	post,
	crumbs,
}: {
	post: Sanity.BlogPost
	crumbs: Sanity.Page[]
}) => {
	const imageProps = useNextSanityImage(client, post.metadata.image ?? null)

	return (
		<header className="flex flex-col items-center justify-center bg-banner-gradient-reversed p-4 md:p-0">
			{/* Breadcrumbs at the top on all screen sizes */}
			<Breadcrumbs
				crumbs={
					crumbs?.map((crumb) => ({
						type: 'internal',
						internal: crumb,
					})) as Omit<Sanity.Link[], '_type' | 'label'>
				}
				className="mb-4 flex md:mb-0 md:hidden"
			/>

			{/* Banner image for mobile screens */}
			{imageProps?.src && (
				<Image
					{...imageProps}
					alt={post.metadata.title}
					className="mb-4 block w-full object-cover md:hidden"
				/>
			)}

			{/* Banner background image for medium screens and above */}
			<div
				className="hidden h-[60vh] w-full items-center justify-center md:flex md:p-10"
				style={{
					background: imageProps?.src
						? `linear-gradient(103.71deg, rgba(247, 232, 211, 0.7) 32.55%, transparent), url(${imageProps.src})`
						: 'linear-gradient(103.71deg, rgba(247, 232, 211, 0.7) 32.55%, transparent)',
					backgroundSize: 'cover',
					backgroundPosition: 'center',
					backgroundRepeat: 'no-repeat',
					minHeight: '60vh',
					overflow: 'hidden',
				}}
			>
				<div className="container flex h-full flex-col justify-center space-y-4">
					<Breadcrumbs
						crumbs={
							crumbs?.map((crumb) => ({
								type: 'internal',
								internal: crumb,
							})) as Omit<Sanity.Link[], '_type' | 'label'>
						}
						className="mb-4 hidden md:mb-0 md:flex"
					/>
					<Date value={post.publishDate} />
					<h1 className="w-full text-[28px] font-semibold leading-snug sm:text-[36px] md:w-[500px] md:text-[50px]">
						{post.metadata.title.split(':')[0]}:
						<br />
						{post.metadata.title.split(':')[1]}
					</h1>
					<Categories categories={post.categories} />
				</div>
			</div>

			{/* Date and title for mobile screens */}
			<div className="flex flex-col items-start space-y-2 md:hidden">
				<Date value={post.publishDate} />
				<h1 className="text-[28px] font-semibold leading-snug">
					{post.metadata.title.split(':')[0]}:
					<br />
					{post.metadata.title.split(':')[1]}
				</h1>
				<Categories categories={post.categories} />
			</div>
		</header>
	)
}

export default BlogBanner
