'use client'

import { useLanguage } from '@/context/LanguageContext'
import React from 'react'
import StaticPage from '../../../ui/StaticPage'

const Governance: React.FC = () => {
	const { translations } = useLanguage()
	return (
		<StaticPage
			bannerTitle={translations.governance.bannerTitle}
			bannerSubtitle={translations.governance.bannerSubtitle}
			title={translations.governance.title}
			content={translations.governance.content}
		/>
	)
}

export default Governance
