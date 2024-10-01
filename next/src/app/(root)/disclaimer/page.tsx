'use client'

import { useLanguage } from '@/context/LanguageContext'
import React from 'react'
import StaticPage from '../../../ui/StaticPage'

const Disclaimer: React.FC = () => {
	const { translations } = useLanguage()
	return (
		<StaticPage
			bannerTitle={translations.disclaimer.bannerTitle}
			bannerSubtitle={translations.disclaimer.bannerSubtitle}
			title={translations.disclaimer.title}
			content={translations.disclaimer.content}
		/>
	)
}

export default Disclaimer
