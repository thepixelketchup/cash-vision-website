import FAQComponent from '../../../../ui/FAQComponent'

const TaxFAQPage = ({ params }: { params: { subcategory: string } }) => {
	const { subcategory } = params

	return <FAQComponent category="tax" subcategory={subcategory as string} />
}

export default TaxFAQPage
