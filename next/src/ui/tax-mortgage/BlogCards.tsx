import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Image from 'next/image'
import {cn} from "@/lib/utils";
import Link from "next/link";

const BlogCards = ({
	image,
	text,
	className,
	link
}: {
	image: string | StaticImport
	text: string
	className?:string
	link:string
}) => {
	return (
		<Link href={link} className={cn("flex max-h-[400px] w-[310px] flex-col rounded-xl bg-beige500 hover:shadow-lg duration-75 ease-in-out", className)}>
			<Image src={image} alt={text} className="aspect-auto w-full rounded-xl" />
			<p className="p-5 xl:p-3 text-xl xl:text-lg font-medium text-darkBlue">{text}</p>
		</Link>
	)
}

export default BlogCards
