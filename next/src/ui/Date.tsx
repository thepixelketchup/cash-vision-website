export default function ({ language, value }: { language: String; value: string }) {
	if (!value) return null;

	const months: Record<string, string> = {
		'01': language === 'en' ? 'January' : 'Januari',
		'02': language === 'en' ? 'February' : 'Februari',
		'03': language === 'en' ? 'March' : 'Maart',
		'04': language === 'en' ? 'April' : 'April',
		'05': language === 'en' ? 'May' : 'Mei',
		'06': language === 'en' ? 'June' : 'Juni',
		'07': language === 'en' ? 'July' : 'Juli',
		'08': language === 'en' ? 'August' : 'Augustus',
		'09': language === 'en' ? 'September' : 'September',
		'10': language === 'en' ? 'October' : 'Oktober',
		'11': language === 'en' ? 'November' : 'November',
		'12': language === 'en' ? 'December' : 'December',
	};

	const date = value.split('-');
	const day = date[2].startsWith('0') ? date[2][1] : date[2];

	const endings: Record<string, string> = {
		'1': 'st',
		'2': 'nd',
		'3': 'rd',
	};

	const suffix =
		language === 'en' && endings[day] ? endings[day] : language === 'en' ? 'th' : '';

	return (
		<div>
			<span>
				{day}
				{suffix}
			</span>{' '}
			<span>{months[date[1]]}</span> <span>{date[0]}</span>
		</div>
	);
}
