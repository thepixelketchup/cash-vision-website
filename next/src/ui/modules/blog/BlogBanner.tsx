'use client'

import Date from '@/ui/Date'
import Categories from './Categories'
import client from '@/lib/sanity/client'
import { useNextSanityImage } from 'next-sanity-image'
import Breadcrumbs from '../Breadcrumbs'
import Image from 'next/image'
import {useLanguage} from "@/context/LanguageContext";

const BlogBanner = ({
	post,
	crumbs,
}: {
	post: Sanity.BlogPost
	crumbs: Sanity.Page[]
}) => {
	const imageProps = useNextSanityImage(client, post.metadata.image ?? null)
	crumbs.reverse()
	const {language} = useLanguage()

	return (
		<header className="flex flex-col items-center justify-between bg-banner-gradient-reversed px-mobileSides py-4 md:p-0">
			{/* Breadcrumbs at the top on all screen sizes */}
			{/*<Breadcrumbs*/}
			{/*	crumbs={*/}
			{/*		crumbs?.map((crumb) => ({*/}
			{/*			type: 'internal',*/}
			{/*			internal: crumb,*/}
			{/*		})) as Omit<Sanity.Link[], '_type' | 'label'>*/}
			{/*	}*/}
			{/*	className="mb-4 flex md:mb-0 md:hidden"*/}
			{/*/>*/}

			{/* Banner image for mobile screens */}
			{imageProps?.src && (
				<Image
					{...imageProps}
					alt={language === "en"
						? post.metadata.title
						: (post.metadata as { title_dutch?: string }).title_dutch || post.metadata.title}
					className="mb-4 block w-full object-cover md:hidden"
				/>
			)}

			{/* Banner background image for medium screens and above */}
			<div
				className="hidden min-h-[60vh] w-full items-center justify-between px-mobileSides md:flex md:py-10 xl:px-sides"
				style={{
					background: imageProps?.src
						? `linear-gradient(103.71deg, rgba(247, 232, 211, 1) 32.55%, transparent), url(${imageProps.src})`
						: 'linear-gradient(103.71deg, rgba(247, 232, 211, 1) 32.55%, transparent)',
					backgroundSize: 'cover',
					backgroundPosition: 'center',
					backgroundRepeat: 'no-repeat',
					minHeight: '60vh',
					overflow: 'hidden',
				}}
			>
				<div className="flex h-full w-full flex-col justify-between space-y-4 lg:w-[95%] xl:w-[80%]">
					{/*<Breadcrumbs*/}
					{/*	crumbs={*/}
					{/*		crumbs?.map((crumb) => ({*/}
					{/*			type: 'internal',*/}
					{/*			internal: crumb,*/}
					{/*		})) as Omit<Sanity.Link[], '_type' | 'label'>*/}
					{/*	}*/}
					{/*	className="mb-4 hidden md:mb-0 md:flex"*/}
					{/*/>*/}
					<div className="flex flex-col">
						<Date language={language} value={post.publishDate} />
						<h1 className="w-full py-2 text-[28px] font-semibold leading-[1.1em] sm:text-[36px] md:text-[48px] lg:w-[70%]">
							{language === "en"
								? post.metadata.title
								: (post.metadata as { title_dutch?: string }).title_dutch || post.metadata.title}
						</h1>
						<Categories categories={post.categories} />
					</div>
				</div>
			</div>

			{/* Date and title for mobile screens */}
			<div className="flex w-full flex-col items-start space-y-2 md:hidden">
				<Date language={language} value={post.publishDate} />
				<h1 className="w-full text-[20px] font-semibold leading-snug">
					{language === "en"
						? post.metadata.title
						: (post.metadata as { title_dutch?: string }).title_dutch || post.metadata.title}
				</h1>
				<Categories categories={post.categories} />
			</div>
		</header>
	)
}

export default BlogBanner
