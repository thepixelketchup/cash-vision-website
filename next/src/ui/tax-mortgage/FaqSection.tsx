import {FAQComponentType, FeaturedFaqType} from '@/types/CustomComponentTypes'
import FeaturedFAQ from '../FeaturedFAQ'

const FaqSection = ({ category, title, faqData }: FAQComponentType) => {
	return (
		<div className="w-full flex items-center justify-center px-mobileSides py-20 xl:px-sides">
			<div className="flex gap-8 flex-col lg:flex-row w-full items-center lg:items-start justify-between">
				<h1 className="text-[28px] lg:text-[42px] font-bold text-darkBlue text-center lg:text-left" dangerouslySetInnerHTML={{__html:title}} />
				<FeaturedFAQ category={category} faqs={faqData}/>
			</div>
		</div>
	)
}

export default FaqSection
