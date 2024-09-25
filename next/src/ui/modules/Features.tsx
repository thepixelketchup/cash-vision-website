import featuresBanner from '@/assets/miscBanner.jpg'
import Image from 'next/image'
import couple from '@/assets/couple.jpg'
import {
	FeaturesCardData,
} from '@/types/CustomComponentTypes'
import CustomButton from '../CustomButton'
import { IoShieldCheckmark } from 'react-icons/io5'
import { FaBriefcase } from 'react-icons/fa6'
import { TfiTarget } from 'react-icons/tfi'
import { LuMessageSquare } from 'react-icons/lu'
import FeatureCard from '../FeatureCard'

const featureData: FeaturesCardData = [
	{
		title: 'Experienced Indian Professional',
		description:
			'We understand the unique needs of Indian expats in the Netherlands.',
		Icon: IoShieldCheckmark,
	},
	{
		title: 'Deep Knowledge of Dutch Regulations',
		description:
			'We stay up-to-date on the latest Dutch tax and mortgage laws to ensure you receive the most accurate advice.',
		Icon: FaBriefcase,
	},
	{
		title: 'Focus on What Matters',
		description:
			'Let us handle your finances so you can focus on building your life in the Netherlands.',
		Icon: TfiTarget,
	},
	{
		title: 'Transparent Communication',
		description:
			'We keep you informed and discuss details in every step. Our team is fluent in both Hindi and Dutch',
		Icon: LuMessageSquare,
	},
]

const Features = () => {
	return (
		<>
			<FeatureBanner />
			<div className="relative flex min-h-screen w-full flex-col items-center justify-center px-mobileSides xl:px-sides">
				<div className="flex flex-col lg:flex-row w-full items-center gap-8 justify-between pb-20 pt-20 lg:pt-40">
					<div className="h-[50vh] md:h-[70vh] w-full lg:w-2/5">
						<Image
							src={couple}
							alt="couple-image"
							className="h-full w-full object-cover rounded-xl"
						/>
					</div>
					<div className="relative lg:right-28 flex w-full lg:w-2/5 flex-col justify-center gap-5 text-darkBlue900">
						<p className="text-xl font-medium">
							Simplify your financial life in the Netherlands with our expert
							tax and mortgage services. Our team of Indian professionals is
							well-versed in Dutch regulations and committed to finding the most
							suitable solutions for you. From tax filing and optimization to
							securing the best mortgage deal, we've got you covered.
						</p>
						<p className="text-2xl font-semibold">
							Contact us today for a free consultation and take the first step
							towards financial freedom.
						</p>
					</div>
				</div>
				<div
					className="grid grid-cols-1 sm:grid-cols-2 gap-8 place-items-center xl:flex w-full xl:items-center xl:justify-between pb-8">
					{featureData.map((feature, index) => (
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
					text="Talk to us!"
					className="md:w-1/5 rounded-lg mb-8"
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

