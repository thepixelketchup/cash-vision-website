import { BannerProps } from '@/types/CustomComponentTypes'

const Banner: React.FC<BannerProps> = ({ heading, subheading, imgUrl }) => {
	return (
		<div className="px-mobileSides lg:px-sides flex min-h-[60vh] w-full items-center justify-center border border-gray-200 bg-banner-gradient">
			<div className="container flex h-full flex-col-reverse items-center px-0 py-8 md:flex-row md:justify-between md:py-0">
				<div className="flex h-full w-full flex-col justify-center gap-3 text-left text-[#1E0E62] md:w-2/5">
					<h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
						{heading}
					</h1>
					<p className="md:text-md text-sm font-medium">{subheading}</p>
				</div>
				<img
					src={imgUrl}
					alt="banner-img"
					className="mt-4 aspect-auto w-full mix-blend-multiply sm:mt-0 sm:w-[50%] md:h-[60%] md:w-[40%]"
				/>
			</div>
		</div>
	)
}

export default Banner
