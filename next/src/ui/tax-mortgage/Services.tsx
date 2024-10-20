import { cn } from '@/lib/utils'
import CustomButton from '../CustomButton'
import { ServicesCard } from '../modules/Services'
import mortgageService from '@/assets/mortgage-services.png'
import { CgChevronRight } from 'react-icons/cg'
import {TaxServicesComponentType} from "@/types/CustomComponentTypes";

const servicesData = {
	mortgage: [
		{ text: 'Calculate maximum Mortgage', href: '/mortgage/maximum-mortgage-calculator' },
		{ text: 'Current Interest Rate', href: '/mortgage/mortgage-interest-rates' },
		{ text: 'Buy your first house', href: '/blog/buying-a-house-in-the-netherlands' },
		{ text: 'Making a realistic offer', href: '/blog/realistic-offer-on-a-house' },
		{ text: 'Buy your second house', href: '/blog/new-house-mortgage' },
		{ text: 'Home value appreciation', href: '/blog/home-value-appreciation-in-the-netherlands' },
		{ text: 'Changes to NHG and Mortgage limit', href: '/blog/changes-to-nhg-and-the-mortgage-limit-for-2024-and-2025-what-homebuyers-need-to-know' },
		{ text: 'Mortgage Types', href: '/blog/mortgage-types-in-the-netherlands-a-guide-from-cash-vision' },
	],
	tax: [
		{ text: 'Change on Wet DBA', href: '/blog/wet-dba-what-it-means-for-freelancers-and-clients-in-the-netherlands' },
		{ text: 'DGA Salary', href: '/blog/dga-salary-current-norm-and-changes-in-2025' },
		{ text: 'Tax deductible costs', href: '/blog/tax-deductible-costs-after-purchasing-a-home-in-the-netherlands' },
		{ text: 'Tax Filing', href: '/blog/filing-tax-returns-in-the-netherlands' },
		{ text: 'Transfer tax on purchasing home', href: '/blog/transfer-tax-on-purchasing-your-own-home-in-the-netherlands' },
		{ text: 'Understanding VAT period', href: '/blog/understanding-the-vat-period-after-starting-a-business' },
	],
}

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
