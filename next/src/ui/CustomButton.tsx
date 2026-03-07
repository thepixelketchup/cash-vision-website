import { cn } from '@/lib/utils'
import { CustomButtonProps } from '@/types/CustomComponentTypes'
import Link from 'next/link'
import React from 'react'
import { CgSpinner } from 'react-icons/cg'

const CustomButton: React.FC<CustomButtonProps> = ({
	text,
	className,
	onClick,
	type,
	variants,
	Icon,
	href,
	iconPos,
	disabled,
}) => {
	let variantStyles
	switch (variants) {
		case 'secondary':
			variantStyles = 'text-gray-800 bg-gray-300 hover:bg-opacity-90'
			break
		case 'destructive':
			variantStyles = 'bg-destructive-gradient'
			break
		case 'outline':
			variantStyles =
				'border border-[rgba(0,0,0,0.5)] hover:bg-[rgba(0,0,0,0.5)]'
			break
		case 'ghost':
			variantStyles = 'hover:bg-[rgba(0,0,0,0.5)]'
			break
		case 'icon':
			variantStyles = `flex ${iconPos === 'right' && 'flex-row-reverse'} bg-blue300 text-black items-center justify-between p-3 border border-blue700`
			break
		case 'withIcon':
			variantStyles =
				'flex items-center justify-center gap-3 border border-gray-300 hover:bg-gray-300'
			break
		case 'loading':
			variantStyles = 'flex items-center justify-center gap-2 text-gray-400'
			break
		default:
			variantStyles = 'bg-primary-gradient'
			break
	}
	return (
		<>
			{!href ? (
				<button
					className={cn(
						'flex items-center justify-center rounded-lg px-8 py-2.5 text-white transition-all duration-150 ease-in-out hover:shadow-xl active:shadow-inset-custom',
						variantStyles,
						className,
					)}
					onClick={onClick}
					type={type}
				>
					{Icon && <Icon />}
					{variants === 'loading' && <CgSpinner />}
					{text}
				</button>
			) : (
				<Link
					href={href}
					className={cn(
						'flex items-center justify-center rounded px-8 py-2.5 text-white transition-all duration-150 ease-in-out hover:shadow-xl active:shadow-inset-custom',
						variantStyles,
						className,
					)}
					onClick={onClick}
					type={type}
				>
					{Icon && <Icon />}
					{variants === 'loading' && <CgSpinner />}
					{text}
				</Link>
			)}
		</>
	)
}

export default CustomButton
