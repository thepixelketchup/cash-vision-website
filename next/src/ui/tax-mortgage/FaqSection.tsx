import { FeaturedFaqType } from '@/types/CustomComponentTypes'
import FeaturedFAQ from '../FeaturedFAQ'

const faqData: Record<string, FeaturedFaqType[]> = {
	mortgage: [
		{
			heading: 'How do I buy a house as a starter?',
			desc: 'lorem ipsum',
		},
		{
			heading: 'How much does it cost to buy a house?',
			desc: 'lorem ipsum',
		},
		{
			heading: 'What are the conditions for buying a house as a starter?',
			desc: 'lorem ipsum',
		},
		{
			heading: 'How much does it cost to buy a house?',
			desc: 'lorem ipsum',
		},
		{
			heading: 'How much does it cost to buy a house?',
			desc: 'lorem ipsum',
		},
	],
	tax: [
		{
			heading: 'How do I buy a house as a starter?',
			desc: 'lorem ipsum',
		},
		{
			heading: 'How much does it cost to buy a house?',
			desc: 'lorem ipsum',
		},
		{
			heading: 'What are the conditions for buying a house as a starter?',
			desc: 'lorem ipsum',
		},
		{
			heading: 'How much does it cost to buy a house?',
			desc: 'lorem ipsum',
		},
		{
			heading: 'How much does it cost to buy a house?',
			desc: 'lorem ipsum',
		},
	],
}

const FaqSection = ({ category }: { category: 'tax' | 'mortgage' }) => {
	return (
		<div className="w-full flex items-center justify-center px-mobileSides py-20 xl:px-sides">
			<div className="flex gap-8 flex-col lg:flex-row w-full items-center lg:items-start justify-between">
				<h1 className="text-[28px] lg:text-[42px] font-bold text-darkBlue text-center">
					Your questions <br className="lg:block hidden"/>
					<span className="text-brown500">answered</span>
				</h1>
				<FeaturedFAQ category={category} faqs={faqData[category]}/>
			</div>
		</div>
	)
}

export default FaqSection
