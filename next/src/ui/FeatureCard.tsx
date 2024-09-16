import { cn } from '@/lib/utils';
import { FeaturesCardProps } from '@/types/CustomComponentTypes';

export default function FeatureCard({
										title,
										description,
										Icon,
										className,
									}: FeaturesCardProps) {
	return (
		<div
			className={cn(
				'flex w-full min-h-[280px] xs:h-[280px] xs:w-[220px] md:h-[328px] md:w-[264px] flex-col items-center gap-4 rounded-lg bg-beige500 px-8 py-10',
				className,
			)}
		>
			<div className="flex h-10 w-10 xs:h-7 xs:w-7 items-center justify-center rounded-full bg-darkBlue">
				<Icon className="h-full w-full p-2.5 xs:p-1.5 text-white" />
			</div>
			<h2 className="text-center text-xl font-extrabold text-darkBlue sm:text-md">
				{title}
			</h2>
			<p className="text-center text-base text-darkBlue900 sm:text-sm">
				{description}
			</p>
		</div>
	);
}
