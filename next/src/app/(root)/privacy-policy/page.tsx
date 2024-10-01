'use client'

import { useLanguage } from '@/context/LanguageContext'
import React from 'react'
import StaticPage from '../../../ui/StaticPage'

const PrivacyPolicy: React.FC = () => {
	const { translations } = useLanguage()
	return (
		<StaticPage
			bannerTitle={translations.privacyPolicy.bannerTitle}
			bannerSubtitle={translations.privacyPolicy.bannerSubtitle}
			title={translations.privacyPolicy.title}
			content={translations.privacyPolicy.content}
		/>
	)
}

export default PrivacyPolicy
