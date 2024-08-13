export default function ({ value }: { value: string }) {
	if (!value) return null

	const months: Record<string, string> = {
		'01': 'January',
		'02': 'February',
		'03': 'March',
		'04': 'April',
		'05': 'May',
		'06': 'June',
		'07': 'July',
		'08': 'August',
		'09': 'September',
		'10': 'October',
		'11': 'November',
		'12': 'December',
	}

	const date = value.split('-')

	const ending: Record<string, string> = {
		'1': 'st',
		'2': 'nd',
		'3': 'rd',
	}

	return (
		<div>
			<span>
				{JSON.stringify(date[2]).split('')[1] === '0'
					? JSON.stringify(date[2]).split('')[2]
					: date[2]}
				{Object.keys(ending).includes(JSON.stringify(date[2]).split('')[2])
					? ending[JSON.stringify(date[2]).split('')[1]]
					: 'th'}
			</span>{' '}
			<span>{months[date[1]]}</span> <span>{date[0]}</span>
		</div>
	)
}
