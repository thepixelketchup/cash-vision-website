import staticBannerImg from '@/assets/blog_bottom_banner.png'
import Banner from '@/ui/Banner'
import FAQAccordion from '@/ui/FAQAccordion'
import { staticPagesContent } from '../../../../data/index'
import TabNavigation from '../../../../ui/TabNavigation'
import Accordion from '../../../../ui/modules/AccordionList'

const FAQPage: React.FC = () => {
	return (
		<div>
			<Banner
				imgUrl={staticBannerImg}
				heading="Privacy Statement Cash Vision"
				subheading="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. "
			/>
			<TabNavigation baseUrl="/faq" className="relative bottom-5" />
			<div className="p-4">
				<FAQAccordion category="mortgage" />
			</div>
		</div>
	)
}

export default FAQPage
