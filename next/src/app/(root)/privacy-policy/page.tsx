import React from 'react'
import { staticPagesContent } from '../../../data'
import StaticPage from '../../../ui/StaticPage'

const PrivacyPolicy: React.FC = () => {
	return (
		<StaticPage
			title={staticPagesContent.privacyPolicy.title}
			content={staticPagesContent.privacyPolicy.content}
		/>
	)
}

export default PrivacyPolicy
