'use client'

import React, { useEffect, useState } from 'react'

const ProgressBar = () => {
	const [scrollProgress, setScrollProgress] = useState(0)

	const calculateScrollProgress = () => {
		const scrollTop = window.scrollY
		const docHeight = document.documentElement.scrollHeight - window.innerHeight
		const scrollPercentage = (scrollTop / docHeight) * 100
		setScrollProgress(scrollPercentage)
	}

	useEffect(() => {
		window.addEventListener('scroll', calculateScrollProgress)
		return () => window.removeEventListener('scroll', calculateScrollProgress)
	}, [])

	return (
		<div className="fixed left-0 top-[5.4rem] md:top-[6.5rem] z-50 h-1 w-full bg-gray-200">
			<div
				className="transition-width bg-beige-dark h-full duration-300 ease-out"
				style={{ width: `${scrollProgress}%` }}
			></div>
		</div>
	)
}

export default ProgressBar
