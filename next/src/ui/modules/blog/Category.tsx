export default function Category({
	value,
	label,
}: {
	value?: Sanity.BlogCategory
	label?: string
}) {
	function capitalizeFirstLetter(str:string):string{
		return str.charAt(0).toUpperCase() + str.slice(1);
	}
	function splitNCapitalize(str:string, splitChar:string):string{
		const newStrArr = str.split(splitChar)
		let newStr = ""
		newStrArr.forEach(str=>{
			newStr+=capitalizeFirstLetter(str)+" "
		})
		return newStr
	}
	console.log(splitNCapitalize(label!, "-"))
	return (
		<div>
			{`${label && splitNCapitalize(label!, "-")}` ||
				`${splitNCapitalize(value?.title!, "-")}`}
		</div>
	)
}
