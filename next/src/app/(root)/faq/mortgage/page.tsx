import Banner from '@/ui/Banner'
import FAQAccordion from '@/ui/FAQAccordion'
import { staticPagesContent } from '../../../../data/index'
import TabNavigation from '../../../../ui/TabNavigation'
import Accordion from '../../../../ui/modules/AccordionList'

const FAQPage: React.FC = () => {
	return (
		<div>
			<Banner
				imgUrl="https://media.istockphoto.com/id/1354201038/vector/money-or-business-or-salary-concept-illustration-with-cartoon-3d-rendered-hand-holding.jpg?s=612x612&w=0&k=20&c=NyNIXtizXiJ2BstPd57pk8DRl7hgMpQfXf4gjgQdP28="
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
