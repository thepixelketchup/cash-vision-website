import { cn } from '@/lib/utils'
import CustomButton from '../CustomButton'
import { ServicesCard } from '../modules/Services'
import mortgageService from '@/assets/mortgage-services.png'
import { CgChevronRight } from 'react-icons/cg'

const servicesData = {
	mortgage: [
		{ text: 'Calculate maximum Mortgage', href: '/mortgage/maximum-mortgage-calculator' },
		{ text: 'Current Interest Rate', href: '/mortgage/mortgage-interest-rates' },
		{ text: 'Buy your first house', href: '#' },
		{ text: 'Mortgage for Expats', href: '#' },
		{ text: 'Buy your second house', href: '#' },
		{ text: 'Buy house as an entrepreneur', href: '#' },
		{ text: 'Make home sustainable', href: '#' },
		{ text: 'Buy a house together', href: '#' },
		{ text: 'Renovate your house', href: '#' },
		{ text: 'Re-finance your house', href: '#' },
	],
	tax: [
		{ text: 'New Tax Regime', href: '#' },
		{ text: 'Corporate tax', href: '#' },
		{ text: 'Income Tax Filling', href: '#' },
		{ text: 'Tax planning & Advisory', href: '#' },
		{ text: 'Tax Return Optimization', href: '#' },
		{ text: 'Expatriate Tax Regulations', href: '#' },
		{ text: 'Dutch Payroll Services', href: '#' },
		{ text: 'Filler Copy', href: '#' },
	],
}

const Services = ({ category }: { category: 'tax' | 'mortgage' }) => {
	return (
		<div className="flex min-h-screen w-full flex-col gap-20 bg-beige500 px-mobileSides py-20 xl:px-sides">
			<div className="flex flex-col xl:flex-row items-center gap-8 justify-between text-darkBlue">
				<div className="w-full flex flex-col items-center xl:w-[20%]">
					<h1 className="text-[28px] sm:text-[42px] font-bold">How can we help you?</h1>
					<p className="text-md sm:text-xl font-medium">
						Just tell us what your situation is and leave the rest to Cash
						Vision
					</p>
				</div>
				<div className="grid w-full xl:w-[70%] grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5">
					{servicesData[category].map((service, index) => (
						<CustomButton
							key={index}
							type="button"
							variants="icon"
							iconPos="right"
							Icon={CgChevronRight}
							text={service.text}
							href={service.href}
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
				title={`Are you still lost?<br/>
Let us help you`}
				imagePos="left"
				image={mortgageService}
				buttons={[{ text: 'Book Appointment', href: '/book-appointment' }]}
				description={`Navigating the ${category} process can be overwhelming, but we're here to guide you every step of the way.`}
				buttonClassName="w-[250px] bg-primary-gradient border-none rounded-lg text-white"
			/>
		</div>
	)
}

export default Services
