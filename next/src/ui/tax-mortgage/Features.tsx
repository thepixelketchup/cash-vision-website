import { FeaturesCardData, FeaturesProps } from '@/types/CustomComponentTypes'
import { FaBriefcase } from 'react-icons/fa6'
import { IoShieldCheckmark } from 'react-icons/io5'
import { LuMessageSquare } from 'react-icons/lu'
import { TfiTarget } from 'react-icons/tfi'
import FeatureCard from '../FeatureCard'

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
