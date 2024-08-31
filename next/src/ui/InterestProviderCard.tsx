import Image from 'next/image'

const InterestProviderCard = ({
	image,
	alt,
}: {
	image: string
	alt: string
}) => {
	return (
		<div className="flex h-[200px] w-[200px] items-center justify-center sm:h-[250px] sm:w-[250px] lg:h-[290px] lg:w-[290px]">
			<Image src={image} alt={alt} className="h-full w-full object-contain" />
		</div>
	)
}

export default InterestProviderCard
