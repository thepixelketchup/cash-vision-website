'use client'

import { useLanguage } from '@/context/LanguageContext'
import React from 'react'
import StaticPage from '../../../ui/StaticPage'

const CookiePolicy: React.FC = () => {
	const { translations } = useLanguage()
	return (
		<StaticPage
			bannerTitle={translations.cookiePolicy.bannerTitle}
			bannerSubtitle={translations.cookiePolicy.bannerSubtitle}
			title={translations.cookiePolicy.title}
			content={translations.cookiePolicy.content}
		/>
	)
}

export default CookiePolicy
