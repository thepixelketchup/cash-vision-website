import Img from '@/ui/Img'

export default function Image({
	value,
}: {
	value: Sanity.Image & {
		caption?: string
		source?: string
	}
}) {
	return (
		<figure className="max-lg:full-bleed !mb-4 !mt-8 flex items-center justify-center space-y-2 text-center md:![grid-column:bleed]">
			<Img
				className="max-h-svh bg-neutral-50 px-mobileSides md:w-full md:px-0"
				image={value}
				imageWidth={1500}
			/>
		</figure>
	)
}
