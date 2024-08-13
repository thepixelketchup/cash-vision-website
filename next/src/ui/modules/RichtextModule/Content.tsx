import { PortableText } from '@portabletext/react'
import AnchoredHeading from './AnchoredHeading'
import Image from './Image'
import Code from './Code'
import { cn } from '@/lib/utils'

export default function Content({
	value,
	className,
	children,
}: { value: any } & React.HTMLProps<HTMLDivElement>) {
	return (
		<div className={cn('space-y-[1em] [&>:first-child]:!mt-0', className)}>
			<PortableText
				value={value}
				components={{
					block: {
						h1: (node) => <RichTextLine Tag="h1">{node.children}</RichTextLine>,
						h2: (node) => (
							<RichTextLine Tag="h2" className="text-[32px]">
								{node.children}
							</RichTextLine>
						),
						h3: (node) => <RichTextLine Tag="h3">{node.children}</RichTextLine>,
						h4: (node) => (
							<RichTextLine Tag="h4" className="text-[22px] font-medium">
								{node.children}
							</RichTextLine>
						),
						h5: (node) => <RichTextLine Tag="h5">{node.children}</RichTextLine>,
						h6: (node) => <RichTextLine Tag="h6">{node.children}</RichTextLine>,
						blockquote: ({ children }) => (
							<blockquote className="border-l-2 pl-4">
								<p>{children}</p>
							</blockquote>
						),
						normal: (node) => (
							<RichTextLine Tag="p" className="font-medium">
								{node.children}
							</RichTextLine>
						),
					},
					types: {
						image: Image,
						code: Code,
					},
				}}
			/>

			{children}
		</div>
	)
}

function RichTextLine({
	Tag,
	children,
	className,
}: {
	Tag: keyof JSX.IntrinsicElements
	children: React.ReactNode
	className?: string
}) {
	return <Tag className={cn(className)}>{children}</Tag>
}
