import { staticPagesContent } from '../../../data/index'
import TabNavigation from '../../../ui/TabNavigation'
import Accordion from '../../../ui/modules/AccordionList'

const FAQPage: React.FC = () => {
	return (
		<div>
			<TabNavigation baseUrl="/faq" />
			{/* <Accordion items={staticPagesContent.faq.tax} /> */}
		</div>
	)
}

export default FAQPage
