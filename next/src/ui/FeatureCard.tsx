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
				'xs:h-[280px] xs:w-[220px] flex min-h-[280px] w-full flex-col items-center gap-4 rounded-lg bg-beige500 px-8 py-10 md:h-[328px] md:w-[264px] xl:h-[370px]',
				className,
			)}
		>
			<div className="xs:h-7 xs:w-7 flex h-10 w-10 items-center justify-center rounded-full bg-darkBlue">
				<Icon className="xs:p-1.5 h-full w-full p-2.5 text-white" />
			</div>
			<h2 className="sm:text-md text-center text-xl font-extrabold text-darkBlue">
				{title}
			</h2>
			<p className="text-center text-base text-darkBlue900 sm:text-sm">
				{description}
			</p>
		</div>
	)
}
