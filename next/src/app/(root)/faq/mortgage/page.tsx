'use client'

import staticBannerImg from '@/assets/blog_bottom_banner.png'
import { useLanguage } from '@/context/LanguageContext'
import Banner from '@/ui/Banner'
import FAQAccordion from '@/ui/FAQAccordion'
import { staticPagesContent } from '../../../../data/index'
import TabNavigation from '../../../../ui/TabNavigation'
import Accordion from '../../../../ui/modules/AccordionList'

const FAQPage: React.FC = () => {
	const { translations } = useLanguage()
	return (
		<div>
			<Banner
				imgUrl={staticBannerImg}
				heading={translations.faq.mortgage.title}
				dutchHeading={translations.faq.mortgage.title}
				subheading={translations.faq.mortgage.subtitle}
				dutchSubHeading={translations.faq.mortgage.subtitle}
			/>
			<TabNavigation baseUrl="/faq" className="relative bottom-5" />
			<div className="p-4">
				<FAQAccordion category="mortgage" />
			</div>
		</div>
	)
}

export default FAQPage
