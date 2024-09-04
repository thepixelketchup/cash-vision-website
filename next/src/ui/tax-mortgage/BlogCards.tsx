import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Image from 'next/image'

const BlogCards = ({
	image,
	text,
}: {
	image: string | StaticImport
	text: string
}) => {
	return (
		<div className="flex h-[310px] w-[350px] flex-col rounded-xl bg-beige500">
			<Image src={image} alt={text} className="aspect-auto w-full rounded-xl" />
			<p className="p-5 text-xl font-medium text-darkBlue">{text}</p>
		</div>
	)
}

export default BlogCards
