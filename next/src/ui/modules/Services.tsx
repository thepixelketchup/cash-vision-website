import { cn } from '@/lib/utils'
import {
	ServicesCardProps, ServicesComponentType,
} from '@/types/CustomComponentTypes'
import Image from 'next/image'
import { CgChevronRight } from 'react-icons/cg'
import CustomButton from '../CustomButton'

const Services = ({title, cardData}:ServicesComponentType) => {
	return (
		<div className="flex w-full flex-col items-center justify-center bg-beige500">
			<div className="flex min-h-screen w-full flex-col items-center justify-between gap-10 px-mobileSides py-14 xl:px-sides">
				<h1 className="text-3xl font-bold text-darkBlue sm:text-4xl" dangerouslySetInnerHTML={{__html:title}} />
				<div className="flex h-full w-full flex-col items-center justify-center gap-14">
					{Object.keys(cardData).map((key, index) => (
						<ServicesCard
							key={index}
							imagePos={index % 2 === 0 ? 'right' : 'left'}
							title={cardData[key].cardTitle}
							description={cardData[key].cardDesc}
							image={cardData[key].image}
							buttons={cardData[key].buttons}
							buttonClassName="w-full rounded-xl border-none bg-brown200 text-black"
							icon
						/>
					))}
				</div>
			</div>
		</div>
	)
}

export default Services

export function ServicesCard({
	title,
	description,
	image,
	imagePos,
	buttons,
	icon,
	buttonClassName,
}: ServicesCardProps) {
	return (
		<div
			className={cn(
				'flex w-full items-center justify-between rounded-lg bg-white px-10 py-10 shadow-lg sm:px-16 lg:px-24 lg:py-16',
				imagePos === 'left' && 'flex-row-reverse',
			)}
		>
			<div className="flex h-full w-full flex-col gap-5 lg:w-1/2">
				<h1
					className="hidden text-[32px] font-bold text-darkBlue lg:block"
					dangerouslySetInnerHTML={{ __html: title }}
				/>
				<h1 className="block text-center text-[24px] font-bold text-darkBlue sm:text-[32px] lg:hidden">
					{title.split('<br/>').join(' ')}
				</h1>
				<p className="text-base text-darkBlue900">{description}</p>
				<div className="flex h-full w-full flex-col items-center justify-center gap-3 lg:items-start">
					{buttons.map((button, index) => (
						<CustomButton
							key={index}
							href={button.href}
							type="button"
							text={button.text}
							variants={icon ? 'icon' : 'primary'}
							iconPos="right"
							Icon={icon ? CgChevronRight : undefined}
							className={cn(buttonClassName)}
						/>
					))}
				</div>
			</div>
			<Image
				src={image}
				alt="title"
				loading="eager"
				className="hidden aspect-auto w-[30%] lg:block"
			/>
		</div>
	)
}
