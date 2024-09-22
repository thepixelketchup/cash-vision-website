import { FeaturedFaqType } from '@/types/CustomComponentTypes'
import FeaturedFAQ from '../FeaturedFAQ'

const faqData: Record<string, FeaturedFaqType[]> = {
	mortgage: [
		{
			heading: 'Will Mortgage Interest Deduction Remain?',
			desc: 'While the future is uncertain, current policies suggest no immediate \n' +
				'changes. However, it\'s wise to stay informed.',
		},
		{
			heading: 'Do You Only Compare Interest Rates?',
			desc: 'We analyze both interest rates and overall mortgage terms to ensure the \n' +
				'best deal.',
		},
		{
			heading: 'How Can I Calculate My Monthly Payments?',
			desc: 'Your net payment is your gross payment minus tax benefits. We offer \n' +
				'tools to simplify this.',
		},
		{
			heading: 'Can I Keep My Mortgage Rate When Moving?',
			desc: 'Some lenders allow rate transfers under certain conditions.',
		},
		{
			heading: 'What Are Mortgage Risk Classes?',
			desc: 'Risk classes, based on loan-to-value ratios, determine your interest rate, \n' +
				'with lower risks generally getting better rates.',
		},
	],
	tax: [
		{
			heading: 'How Can I Maximize My Tax Refund?',
			desc: 'Maximizing your refund involves utilizing all eligible deductions and \n' +
				'credits, contributing to retirement accounts, and effective tax planning. \n' +
				'We can help identify opportunities specific to your situation.',
		},
		{
			heading: 'What Are Common Tax Deductions I Should Know About?',
			desc: 'Common deductions include mortgage interest, charitable contributions, \n' +
				'medical expenses, and business-related costs. We’ll help you ensure \n' +
				'you’re not missing any.',
		},
		{
			heading: 'How Can I Avoid Tax Penalties?',
			desc: 'Stay compliant by filing on time, making estimated tax payments if \n' +
				'required, and keeping accurate records. Our services include guidance on \n' +
				'avoiding penalties.',
		},
		{
			heading: 'How Does Tax Planning Benefit Me?',
			desc: 'Tax planning helps you minimize tax liability, optimize financial decisions, \n' +
				'and avoid surprises. It’s an essential part of financial management.',
		},
		{
			heading: 'What Should I Do If I Owe Back Taxes?',
			desc: 'If you owe back taxes, contact us immediately. We can assist with \n' +
				'negotiating payment plans or resolving disputes with tax authorities.',
		},
	],
}

const FaqSection = ({ category }: { category: 'tax' | 'mortgage' }) => {
	return (
		<div className="w-full flex items-center justify-center px-mobileSides py-20 xl:px-sides">
			<div className="flex gap-8 flex-col lg:flex-row w-full items-center lg:items-start justify-between">
				<h1 className="text-[28px] lg:text-[42px] font-bold text-darkBlue text-center lg:text-left">
					Your questions <br className="lg:block hidden"/>
					<span className="text-brown500">answered</span>
				</h1>
				<FeaturedFAQ category={category} faqs={faqData[category]}/>
			</div>
		</div>
	)
}

export default FaqSection
