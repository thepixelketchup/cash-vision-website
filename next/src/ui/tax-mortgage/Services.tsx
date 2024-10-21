import { cn } from '@/lib/utils'
import CustomButton from '../CustomButton'
import { ServicesCard } from '../modules/Services'
import mortgageService from '@/assets/mortgage-services.png'
import { CgChevronRight } from 'react-icons/cg'
import {TaxServicesComponentType} from "@/types/CustomComponentTypes";

const Services = ({ category, title, description, buttons, cardData }: TaxServicesComponentType) => {
	return (
		<div className="flex min-h-screen w-full flex-col gap-20 bg-beige500 px-mobileSides py-20 xl:px-sides">
			<div className="flex flex-col xl:flex-row items-center gap-8 justify-between text-darkBlue">
				<div className="w-full flex flex-col items-center xl:w-[30%]">
					<h1 className="text-[28px] sm:text-[42px] font-bold">{title}</h1>
					<p className="text-md sm:text-xl font-medium">
						{description}
					</p>
				</div>
				<div className="grid w-full xl:w-[70%] grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5">
					{buttons.map((button, index) => (
						<CustomButton
							key={index}
							type="button"
							variants="icon"
							iconPos="right"
							Icon={CgChevronRight}
							text={button.text}
							href={button.href}
							className={cn(
								'rounded-lg border-none px-4 py-4 capitalize text-black',
								category === 'mortgage' && index < 2
									? 'bg-brown200'
									: 'bg-white',
							)}
						/>
					))}
				</div>
			</div>
			<ServicesCard
				title={cardData.cardTitle}
				imagePos="left"
				image={mortgageService}
				buttons={[{ text: cardData.buttons[0].text, href: cardData.buttons[0].href }]}
				description={cardData.cardDesc}
				buttonClassName="w-[250px] bg-primary-gradient border-none rounded-lg text-white"
			/>
		</div>
	)
}

export default Services
