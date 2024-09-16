import Banner from '@/ui/Banner'
import staticBannerImg from '@/assets/blog_bottom_banner.png'
import InterestProviderCard from '@/ui/InterestProviderCard'
import { importAllImages } from '@/lib/utils'

const page = () => {
	const images = importAllImages(
		(require as any).context('@/assets/logos', false, /\.(png|jpe?g|svg)$/),
	)

	console.log(images)

	return (
		<div>
			<Banner
				imgUrl={staticBannerImg}
				heading="Privacy Statement Cash Vision"
				subheading="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
			/>
			<div className="flex w-full items-center justify-center px-mobileSides py-10 xl:px-sides">
				<div className="flex w-full flex-wrap justify-center gap-5">
					{Object.keys(images).map((image, index) => (
						<InterestProviderCard
							key={index}
							image={images[image]}
							alt={image}
						/>
					))}
				</div>
			</div>
		</div>
	)
}

export default page
