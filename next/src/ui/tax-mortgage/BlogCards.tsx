import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Image from 'next/image'
import {cn} from "@/lib/utils";

const BlogCards = ({
	image,
	text,
	className,
}: {
	image: string | StaticImport
	text: string
	className?:string
}) => {
	return (
		<div className={cn("flex max-h-[400px] w-[310px] flex-col rounded-xl bg-beige500", className)}>
			<Image src={image} alt={text} className="aspect-auto w-full rounded-xl" />
			<p className="p-5 xl:p-3 text-xl xl:text-lg font-medium text-darkBlue">{text}</p>
		</div>
	)
}

export default BlogCards
