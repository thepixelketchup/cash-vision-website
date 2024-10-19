"use client";

import { cn } from '@/lib/utils'
import {Fragment, useEffect, useState} from 'react'
import CTA from '@/ui/CTA'
import { stegaClean } from '@sanity/client/stega'
import { CgChevronRight } from 'react-icons/cg'
import Link from "next/link";
import {splitNCapitalize} from "@/ui/modules/blog/Category";

export default function Breadcrumbs({
	crumbs,
	currentPage,
	className,
}: Partial<{
	crumbs: Sanity.Link[]
	currentPage: Sanity.Page | Sanity.BlogPost
	className: string
}>) {

	const [blogLink, setBlogLink] = useState<string>("Blogs");
	const [link, setLink] = useState<string>("");

	function handleBlogPageName(){
		const linkName:string | null = window.localStorage.getItem("pathname")
		setLink(linkName!)
		setBlogLink(linkName!.slice(1));
	}

	useEffect(()=>{
		handleBlogPageName()
	},[])

	return (
		<nav className={cn('w-full py-4 text-left text-sm', className)}>
			<ol
				className="flex flex-wrap items-center gap-x-2 gap-y-1"
				itemScope
				itemType="https://schema.org/BreadcrumbList"
			>
				<Link href="/" className="hover:underline font-medium">Cash Vision</Link>
				<CgChevronRight/>
				<Link href={link} className="hover:underline font-medium">{splitNCapitalize(blogLink,"-")}</Link>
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
