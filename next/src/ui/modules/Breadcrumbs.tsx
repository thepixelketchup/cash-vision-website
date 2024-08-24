import { cn } from '@/lib/utils'
import { Fragment } from 'react'
import CTA from '@/ui/CTA'
import { stegaClean } from '@sanity/client/stega'
import { CgChevronRight } from 'react-icons/cg'

export default async function Breadcrumbs({
	crumbs,
	currentPage,
	className,
}: Partial<{
	crumbs: Sanity.Link[]
	currentPage: Sanity.Page | Sanity.BlogPost
	className: string
}>) {
	return (
		<nav className={cn('w-full py-4 text-left text-sm', className)}>
			<ol
				className="flex flex-wrap items-center gap-x-2 gap-y-1"
				itemScope
				itemType="https://schema.org/BreadcrumbList"
			>
				{crumbs?.map((crumb, key) => (
					<Fragment key={key}>
						<Crumb link={crumb} position={key + 1} />

						<li className="font-bold" role="presentation">
							<CgChevronRight />
						</li>
					</Fragment>
				))}

				<Crumb position={(crumbs?.length || 0) + 2}>
					{currentPage?.title || currentPage?.metadata.title}
				</Crumb>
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
