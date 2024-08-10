'use client'

import { categoryStore } from '../store'
import Category from '../Category'
import { cn } from '@/lib/utils'
import { Dispatch, SetStateAction, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import css from './Filtering.module.css'

export default function Filter({
	label,
	value = 'All',
	setTab,
}: {
	label: string
	value?: 'All' | string
	setTab?: (label: string) => void
}) {
	const { selected, setSelected, reset } = categoryStore()

	return (
		<button
			className={cn(
				css.filter,
				'flex min-w-[75px] items-center justify-center rounded-lg px-4 py-2 md:min-w-[150px]',
				selected === value
					? 'rounded-lg bg-darkBrown text-center text-white'
					: 'bg-transparent text-black',
			)}
			onClick={() => {
				setSelected(value)
				if (setTab) {
					setTab(`${label[0].toUpperCase()}${label.slice(1)}`)
				}
			}}
		>
			<Category label={label} />
		</button>
	)
}
