'use client'

import { useLanguage } from '@/context/LanguageContext'
import React from 'react'
import StaticPage from '../../../ui/StaticPage'

const TermsAndConditions: React.FC = () => {
	const { translations } = useLanguage()
	return (
		<StaticPage
			bannerTitle={translations.tnc.bannerTitle}
			bannerSubtitle={translations.tnc.bannerSubtitle}
			title={translations.tnc.title}
			content={translations.tnc.content}
		/>
	)
}

export default TermsAndConditions
