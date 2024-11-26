'use client'

import staticBannerImg from '@/assets/blog_bottom_banner.png'
import { useLanguage } from '@/context/LanguageContext'
import Banner from '@/ui/Banner'
import FAQAccordion from '@/ui/FAQAccordion'
import TabNavigation from '@/ui/TabNavigation'

const FAQPage: React.FC = () => {
	const { translations } = useLanguage()
	return (
		<div>
			<Banner
				imgUrl={staticBannerImg}
				heading={translations.faq.title}
				dutchHeading={translations.faq.title}
				subheading={translations.faq.subtitle}
				dutchSubHeading={translations.faq.subtitle}
			/>
			<TabNavigation baseUrl="/faq" className="relative bottom-5" />
			<div className="p-4">
				<FAQAccordion category="all" />
			</div>
		</div>
	)
}

export default FAQPage
