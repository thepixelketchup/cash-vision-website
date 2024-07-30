import React from 'react'
import { staticpagesContent } from '../../data'
import StaticPage from '../../ui/StaticPage'

const PrivacyPolicy: React.FC = () => {
	return (
		<StaticPage
			title={staticpagesContent.privacyPolicy.title}
			content={staticpagesContent.privacyPolicy.content}
		/>
	)
}

export default PrivacyPolicy
