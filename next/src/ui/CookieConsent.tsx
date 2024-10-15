'use client'

import React from 'react'
import { hasCookie, setCookie } from 'cookies-next'
import { cn } from '@/lib/utils'

const CookieConsent = () => {
	const [showConsent, setShowConsent] = React.useState(true)

	React.useEffect(() => {
		setShowConsent(hasCookie('cookieConsent'))
		let interval: any
		if (showConsent) {
			console.log('Cookies accepted')
		}

		return () => {
			clearInterval(interval)
		}
	}, [])

	const acceptCookie = () => {
		setShowConsent(true)
		setCookie('cookieConsent', 'true', {})
	}

	const rejectCookie = () => {
		setShowConsent(true)
		setCookie('cookieConsent', 'false', {})
	}

	if (showConsent) {
		return null
	}

	return (
		<div className="fixed inset-0 z-[1000000000] w-full flex items-center justify-center bg-black bg-opacity-30">
			<div className="fixed bottom-0 w-full flex flex-col sm:flex-row items-center justify-between gap-5 rounded bg-gray-100 py-3 shadow-xl">
				<p className="px-2 sm:px-0 sm:pl-5 text-center text-sm xl:text-lg w-[90vw]">
					This website uses cookies to improve user experience. By using our
					website you consent to all cookies in accordance with our Cookie
					Policy.
				</p>
				<div className="flex items-center gap-3 pr-5">
					<CookieButton onClick={acceptCookie} variant="accept" text="Accept" />
					<CookieButton onClick={rejectCookie} variant="reject" text="Reject" />
				</div>
			</div>
		</div>
	)
}

export default CookieConsent

function CookieButton({
	onClick,
	text,
	variant,
}: {
	onClick: () => void
	text: string
	variant: 'accept' | 'reject'
}) {
	return (
		<button
			className={cn(
				'all flex items-center justify-center rounded border border-slate-700 bg-slate-700 px-5 py-2 text-[12px] text-sm text-white transition duration-100 ease-in-out hover:bg-slate-500',
				{
					'bg-white text-slate-700 hover:bg-slate-700 hover:text-white':
						variant === 'reject',
				},
			)}
			onClick={onClick}
		>
			{text}
		</button>
	)
}
