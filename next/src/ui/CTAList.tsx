'use client'

import { cn } from '@/lib/utils'
import CTA from './CTA'
import { useRouter } from 'next/navigation'

export default function CTAList({
	ctas,
	className,
}: React.HTMLAttributes<HTMLParagraphElement> & {
	ctas?: Sanity.CTA[]
}) {
	const router = useRouter()

	if (!ctas?.length) return null

	return (
		<div className={cn('flex flex-wrap items-center gap-[.5em]', className)}>
			{ctas?.map((cta, key) => (
				<CTA className="max-sm:w-full" {...cta} key={key} />
			))}
		</div>
	)
}
