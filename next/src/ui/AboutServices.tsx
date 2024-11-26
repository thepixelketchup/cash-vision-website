import { AboutServicesType } from '@/types/CustomComponentTypes'
import DescriptiveCard from '@/ui/DescriptiveCards'
import { FeatureBanner } from '@/ui/modules/Features'
import React from 'react'

export default function AboutServices({
	title,
	description,
	servicesDesc,
}: AboutServicesType) {
	return (
		<>
			<FeatureBanner />
			<div className="w-full bg-beige500 px-mobileSides py-20 lg:py-32 xl:px-sides">
				<div className="flex w-full flex-col items-start justify-between gap-10 xl:flex-row">
					<div className="flex w-full flex-col gap-3 xl:w-[500px]">
						<h1
							className="text-[24px] font-bold sm:text-[36px] md:text-[42px]"
							dangerouslySetInnerHTML={{ __html: title }}
						/>
						<p className="text-base font-medium sm:text-xl">{description}</p>
					</div>
					<div className="grid w-full grid-cols-1 items-start gap-8 sm:grid-cols-2">
						{servicesDesc.map((service, index) => (
							<DescriptiveCard
								key={index}
								title={service.title}
								description={service.description}
							/>
						))}
					</div>
				</div>
			</div>
		</>
	)
}
