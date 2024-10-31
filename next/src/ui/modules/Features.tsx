import featuresBanner from '@/assets/miscBanner.jpg'
import Image from 'next/image'
import couple from '@/assets/hero.jpg'
import {
	FeaturesComponentType,
} from '@/types/CustomComponentTypes'
import CustomButton from '../CustomButton'
import FeatureCard from '../FeatureCard'

const Features = ({desc1, desc2, featureCards, cta}:FeaturesComponentType) => {
	return (
		<>
			<FeatureBanner />
			<div className="relative flex min-h-screen w-full flex-col items-center justify-center px-mobileSides xl:px-sides">
				<div className="flex flex-col lg:flex-row w-full items-center gap-8 justify-between pb-20 pt-20">
					<div className="h-[50vh] md:h-[70vh] w-full lg:w-2/5">
						<Image
							src={couple}
							alt="couple-image"
							className="h-full w-full object-cover rounded-xl"
						/>
					</div>
					<div className="relative lg:right-28 flex w-full lg:w-2/5 flex-col justify-center gap-5 text-darkBlue900">
						<p className="text-xl font-medium">
							{desc1}
						</p>
						<p className="text-2xl font-semibold">
							{desc2}
						</p>
					</div>
				</div>
				<div
					className="grid grid-cols-1 sm:grid-cols-2 gap-8 place-items-center xl:flex w-full xl:items-center xl:justify-between pb-8">
					{featureCards.map((feature, index) => (
						<FeatureCard
							key={index}
							title={feature.title}
							description={feature.description}
							Icon={feature.Icon}
						/>
					))}
				</div>
				<CustomButton
					type="button"
					text={cta}
					className="md:w-1/4 lg:w-1/5 rounded-lg mb-8"
					href="/book-appointment"
				/>
			</div>
		</>
	)
}

export default Features

export function FeatureBanner() {
	return (
		<div className="relative h-[30vh] sm:h-[40vh] md:h-[50vh] lg:h-[60vh] w-full">
			<Image
				src={featuresBanner} // Use a relative path from the public folder
				alt="Features Banner"
				layout="fill"
				objectFit="cover"
				objectPosition="center"
			/>
			<div
				className="absolute top-0 left-0 w-full h-full"
				style={{
					background: 'rgba(177, 77, 41, 0.72)',
				}}
			></div>
		</div>
	);
}

