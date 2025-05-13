'use client'

import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'
import CTA from '@/ui/CTA'
import { splitNCapitalize } from '@/ui/modules/blog/Category'
import { stegaClean } from '@sanity/client/stega'
import Link from 'next/link'
import { Fragment, useEffect, useState } from 'react'
import { CgChevronRight } from 'react-icons/cg'

export default function Breadcrumbs({
	crumbs,
	currentPage,
	className,
}: Partial<{
	crumbs: Sanity.Link[]
	currentPage: Sanity.Page | Sanity.BlogPost
	className: string
}>) {
	const { language } = useLanguage()

	const [blogLink, setBlogLink] = useState<string>(
		language === 'nl' ? 'Blogs' : 'Blogs',
	)
	const [link, setLink] = useState<string>('')

	function handleBlogPageName() {
		const linkName: string | null = window.localStorage.getItem('pathname')
		if (linkName === null) {
			setLink('/blog')
			setBlogLink('/tax')
		} else {
			setLink(linkName!)
			setBlogLink(linkName!.slice(1))
		}
	}

	function changeLanguage(text: string) {
		if (text.toLowerCase() === 'news') {
			if (language === 'en') {
				return 'News'
			} else {
				return 'Nieuws'
			}
		} else {
			if (language === 'en') {
				return 'Knowledge Hub'
			} else {
				return 'Kennishub'
			}
		}
	}

	useEffect(() => {
		handleBlogPageName()
	}, [])

	return (
		<nav className={cn('w-full py-4 text-left text-sm', className)}>
			<ol
				className="flex flex-wrap items-center gap-x-2 gap-y-1"
				itemScope
				itemType="https://schema.org/BreadcrumbList"
			>
				<Link href="/" className="font-medium hover:underline">
					Cash Vision
				</Link>
				<CgChevronRight />
				<Link href={link} className="font-medium hover:underline">
					{changeLanguage(splitNCapitalize(blogLink, '-'))}
				</Link>
			</ol>
		</nav>
	)
}

function Crumb({
	link,
	position,
	children,
}: {
	link?: Omit<Sanity.Link, '_type'>
	position: number
} & React.HTMLAttributes<HTMLLIElement>) {
	const content = (
		<>
			<span itemProp="name">
				{stegaClean(
					children || link?.label || link?.internal?.title || link?.external,
				)}
			</span>
			<meta itemProp="position" content={position.toString()} />
		</>
	)

	return (
		<li
			className="line-clamp-1"
			itemProp="itemListElement"
			itemScope
			itemType="https://schema.org/ListItem"
		>
			{link ? (
				<CTA
					className="hover:underline"
					link={{ _type: 'link', ...link }}
					itemProp="item"
				>
					{content}
				</CTA>
			) : (
				content
			)}
		</li>
	)
}
