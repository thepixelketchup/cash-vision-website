import { cn } from '@/lib/utils'
import InteractiveDetails from './InteractiveDetails'
import CTA from '@/ui/CTA'
import { CgChevronRight } from 'react-icons/cg'
import Link from 'next/link'

export default function LinkList({
	links,
}: {
	links: { text: string; href: string }[]
}) {
	return (
		<InteractiveDetails className="group relative" closeAfterNavigate>
			<summary className="flex items-center gap-1 md:px-3">
				Hello
				<CgChevronRight className="transition-transform group-open:rotate-90 md:rotate-90" />
			</summary>

			<ul className="anim-fade-to-b md:frosted-glass left-0 top-full px-3 py-2 max-md:border-l md:absolute md:min-w-max md:rounded md:border md:bg-canvas md:shadow-md">
				{links?.map((link, key) => (
					<li key={key}>
						<Link href={link.href}>{link.text}</Link>
					</li>
				))}
			</ul>
		</InteractiveDetails>
	)
}
