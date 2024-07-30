import React from 'react'
import { staticpagesContent } from '../../data'
import StaticPage from '../../ui/StaticPage'

const TermsAndConditions: React.FC = () => {
	return (
		<StaticPage
			title={staticpagesContent.tnc.title}
			content={staticpagesContent.tnc.content}
		/>
	)
}

export default TermsAndConditions
