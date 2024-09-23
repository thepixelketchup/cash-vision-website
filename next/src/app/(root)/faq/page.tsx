'use client'

import staticBannerImg from '@/assets/blog_bottom_banner.png'
import Banner from '@/ui/Banner'
import FAQAccordion from '@/ui/FAQAccordion'
import TabNavigation from '@/ui/TabNavigation'

const FAQPage: React.FC = () => {
	return (
		<div>
			<Banner
				imgUrl={staticBannerImg}
				heading="All FAQs"
			/>
			<TabNavigation baseUrl="/faq" className="relative bottom-5" />
			<div className="p-4">
				<FAQAccordion category="all" />
			</div>
		</div>
	)
}

export default FAQPage
