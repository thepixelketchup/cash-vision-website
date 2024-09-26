import { BannerProps } from '@/types/CustomComponentTypes'
import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Image from 'next/image'
import CustomButton from './CustomButton'
import { cn } from '@/lib/utils'

const Banner: React.FC<BannerProps> = ({
	heading,
	subheading,
	imgUrl,
	className,
	button,
	buttonText,
	buttonLink,
}) => {
	return (
		<div
			className={cn(
				'flex min-h-[80vh] w-full items-center justify-center border border-gray-200 bg-banner-gradient px-mobileSides xl:px-sides',
				className,
			)}
		>
			<div className="container flex h-full flex-col-reverse items-center px-0 py-8 gap-8 md:flex-row md:justify-between md:py-0">
				<div className="flex h-full w-full flex-col justify-center gap-3 text-left text-[#1E0E62] md:w-1/2 lg:w-2/5">
					<h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
						{heading}
					</h1>
					<p className="md:text-md text-sm font-medium">{subheading}</p>
					{button && (
						<CustomButton
							type="button"
							text={buttonText}
							href={buttonLink}
							className="sm:w-3/5 rounded-lg"
						/>
					)}
				</div>
				<Image
					src={imgUrl as StaticImport}
					alt="banner-img"
					className="mt-4 aspect-auto w-[70%] sm:mt-0 sm:w-[50%] md:w-[30%]"
				/>
			</div>
		</div>
	)
}

export default Banner
