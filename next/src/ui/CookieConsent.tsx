'use client'

import React from 'react'
import { IoMdClose } from "react-icons/io";

const CookieConsent = () => {
	const [showConsent, setShowConsent] = React.useState(false)

	React.useEffect(() => {
		setShowConsent(true)
	}, [])

	return (
		<>{showConsent && <div className="fixed inset-0 z-[1000000000] w-full flex items-center justify-center bg-black bg-opacity-0">
			<div className="fixed bottom-0 w-full flex flex-col sm:flex-row items-center justify-between gap-5 rounded bg-gray-100 py-3 px-5">
				<p className="px-2 sm:px-0 sm:pl-5 text-center md:text-left text-sm xl:text-lg w-full">
					This website uses cookies to improve user experience. By using our
					website you consent to all cookies in accordance with our Cookie
					Policy.
				</p>
				<button onClick={()=>setShowConsent(false)} className="hover:bg-gray-200 transition-all ease-in-out duration-100 rounded-full p-2"><IoMdClose/></button>
			</div>
		</div>}</>
	)
}

export default CookieConsent;
