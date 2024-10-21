import { FeaturesCardData, FeaturesProps } from '@/types/CustomComponentTypes'
import { FaBriefcase } from 'react-icons/fa6'
import { IoShieldCheckmark } from 'react-icons/io5'
import { LuMessageSquare } from 'react-icons/lu'
import { TfiTarget } from 'react-icons/tfi'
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

const Features = ({ title, featuresData }: FeaturesProps) => {
	return (
		<div className="flex min-h-[60vh] w-full flex-col items-center gap-8 px-mobileSides py-20 xl:px-sides">
			{title && (
				<h1 className="flex flex-col text-center text-[22px] sm:text-[32px] lg:text-[42px] font-bold text-darkBlue">
					{title?.split(':')[0]}:<br />
					<span className="text-center text-brown500">
						{title?.split(':')[1]}
					</span>
				</h1>
			)}
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-8 place-items-center xl:flex w-full xl:items-center xl:justify-between">
				{featuresData!.map((feature, index) => (
					<FeatureCard
						key={index}
						title={feature.title}
						description={feature.description}
						Icon={feature.Icon}
					/>
				))}
			</div>
		</div>
	)
}

export default Features
