import { BannerProps } from '@/types/CustomComponentTypes'

const Banner: React.FC<BannerProps> = ({ heading, subheading, imgUrl }) => {
	return (
		<div className="bg-banner-gradient flex h-[60vh] w-full items-center justify-center border border-gray-200">
			<div className="container flex h-full flex-col-reverse items-center px-4 py-8 md:flex-row md:justify-around md:py-0">
				<div className="flex h-full w-full flex-col justify-center gap-3 text-left text-[#1E0E62] md:w-2/5">
					<h1 className="text-3xl font-bold sm:text-4xl md:text-5xl">
						{heading}
					</h1>
					<p className="text-sm font-medium sm:text-base md:text-lg">
						{subheading}
					</p>
				</div>
				<img
					src={imgUrl}
					alt="banner-img"
					className="mt-4 aspect-auto w-[60%] max-w-xs mix-blend-multiply sm:mt-0 sm:w-[50%] md:h-[60%] md:w-[40%] lg:h-[80%]"
				/>
			</div>
		</div>
	)
}

export default Banner
