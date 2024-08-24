import React from 'react'
import { staticPagesContent } from '../../../data'
import StaticPage from '../../../ui/StaticPage'

const TermsAndConditions: React.FC = () => {
	return (
		<StaticPage
			title={staticPagesContent.tnc.title}
			content={staticPagesContent.tnc.content}
		/>
	)
}

export default TermsAndConditions
