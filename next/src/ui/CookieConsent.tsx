'use client'

import React from 'react'
import { IoMdClose } from "react-icons/io";
import Link from "next/link";
import {hasCookie, setCookie} from "cookies-next";
import {useLanguage} from "@/context/LanguageContext";

const CookieConsent = () => {

	const {language} = useLanguage();

	const [showConsent, setShowConsent] = React.useState(false)

	function handleCookieConsent(){
		setShowConsent(false)
		setCookie("cookieConsent",false)
	}

	React.useEffect(() => {
		if(hasCookie("cookieConsent")){
			setShowConsent(false)
		}else{
			setShowConsent(true)
		}
	}, [])

	return (
		<>
			{showConsent && (
				<div
					className="fixed inset-0 z-[1000000000] pointer-events-none w-full flex items-center justify-center">
					<div className="fixed bottom-0 z-[1000000001] w-full flex items-center justify-between gap-5 rounded bg-gray-100 py-3 px-5 pointer-events-auto">
						{language === "en" ? <p className="px-2 sm:px-0 sm:pl-5 text-left text-sm xl:text-lg w-full">
							This website uses cookies to improve user experience. By using our
							website you consent to all cookies in accordance with our <Link href="/cookie-policy"
																							className="font-medium text-brown500">Cookie
							Policy</Link>.
						</p> : <p className="px-2 sm:px-0 sm:pl-5 text-left text-sm xl:text-lg w-full">
							Deze website maakt gebruik van cookies om de gebruikerservaring te verbeteren. Door onze
							website te gebruiken, stemt u in met alle cookies in overeenstemming met ons <Link
							href="/cookie-policy" className="font-medium text-brown500">Cookiebeleid</Link>.
						</p>
						}
						<button onClick={handleCookieConsent}
								className="hover:bg-gray-200 transition-all ease-in-out duration-100 rounded-full p-2">
							<IoMdClose/>
						</button>
					</div>
				</div>
			)}
		</>
	)
}

export default CookieConsent;
