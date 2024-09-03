import featuresBanner from '@/assets/featuresBanner.png'
import Image from 'next/image'
import couple from '@/assets/couple.jpg'
import {
	FeaturesCardData,
	FeaturesCardProps,
} from '@/types/CustomComponentTypes'
import CustomButton from '../CustomButton'
import { IoShieldCheckmark } from 'react-icons/io5'
import { FaBriefcase } from 'react-icons/fa6'
import { TfiTarget } from 'react-icons/tfi'
import { LuMessageSquare } from 'react-icons/lu'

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
			<div className="relative flex min-h-screen w-full flex-col items-center justify-center px-mobileSides lg:px-sides">
				<h1 className="absolute -top-28 text-[145px] font-bold text-brown200">
					Bridging the Gap
				</h1>
				<div className="flex w-full items-center justify-between pb-20 pt-40">
					<div className="h-[70vh] w-2/5">
						<Image
							src={couple}
							alt="couple-image"
							className="h-full w-full object-cover"
						/>
					</div>
					<div className="relative right-28 flex w-2/5 flex-col justify-center gap-5 text-darkBlue900">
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
				<div className="flex w-full items-center justify-between pb-14">
					{featureData.map((feature, index) => (
						<FeatureCard
							key={index}
							title={feature.title}
							description={feature.description}
							Icon={feature.Icon}
						/>
					))}
				</div>
				<CustomButton type="button" text="Talk to us!" className="w-1/5" />
			</div>
		</>
	)
}

export default Features

function FeatureBanner() {
	return (
		<div className="h-[60vh] w-full">
			<Image
				src={featuresBanner}
				alt="features banner"
				className="h-full w-full"
			/>
		</div>
	)
}

function FeatureCard({ title, description, Icon }: FeaturesCardProps) {
	return (
		<div className="flex h-[328px] w-[264px] flex-col items-center gap-4 rounded-lg bg-beige500 px-8 py-10">
			<div className="flex h-10 w-10 items-center justify-center rounded-full bg-darkBlue">
				<Icon className="h-full w-full p-2.5 text-white" />
			</div>
			<h2 className="text-center text-xl font-extrabold text-darkBlue">
				{title}
			</h2>
			<p className="text-center text-base text-darkBlue900">{description}</p>
		</div>
	)
}
