export default function Category({
	value,
	label,
}: {
	value?: Sanity.BlogCategory
	label?: string
}) {
	return (
		<div>
			{`${label && label[0].toUpperCase()}${label && label.slice(1)}` ||
				`${value?.title[0].toUpperCase()}${value?.title.slice(1)}`}
		</div>
	)
}
