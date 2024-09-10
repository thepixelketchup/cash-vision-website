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
		<div className="flex w-full justify-between px-mobileSides py-20 xl:px-sides">
			<h1 className="text-[42px] font-bold text-darkBlue">
				Your questions <br />
				<span className="text-brown500">answered</span>
			</h1>
			<FeaturedFAQ category={category} faqs={faqData[category]} />
		</div>
	)
}

export default FaqSection
