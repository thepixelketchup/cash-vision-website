import { cn } from '@/lib/utils'
import { FeaturesCardProps } from '@/types/CustomComponentTypes'

export default function FeatureCard({
	title,
	description,
	Icon,
	className,
}: FeaturesCardProps) {
	return (
		<div
			className={cn(
				'flex h-[280px] w-[220px] md:h-[328px] md:w-[264px] flex-col items-center gap-4 rounded-lg bg-beige500 px-8 py-10',
				className,
			)}
		>
			<div className="flex h-7 w-7 md:h-10 md:w-10 items-center justify-center rounded-full bg-darkBlue">
				<Icon className="h-full w-full p-1.5 md:p-2.5 text-white" />
			</div>
			<h2 className="text-center text-md md:text-xl font-extrabold text-darkBlue">
				{title}
			</h2>
			<p className="text-center text-sm md:text-base text-darkBlue900">{description}</p>
		</div>
	)
}
