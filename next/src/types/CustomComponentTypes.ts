import { IconType } from 'react-icons'

export type CustomButtonProps = {
	text?: string
	className?: string
	onClick?: () => void
	type: 'button' | 'submit' | 'reset'
	variants?:
		| 'primary'
		| 'secondary'
		| 'destructive'
		| 'outline'
		| 'ghost'
		| 'icon'
		| 'withIcon'
		| 'loading'
	Icon?: IconType
}

export type BannerProps = {
	imgUrl?: string
	heading: string
	subheading: string
}

export type TabNavigationProps = {
	baseUrl: string
}

export type TabListItemProps = {
	baseUrl: string
	path: string
	label: string
}
