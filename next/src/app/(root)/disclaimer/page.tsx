import React from 'react'
import { staticPagesContent } from '../../../data'
import StaticPage from '../../../ui/StaticPage'

const Disclaimer: React.FC = () => {
	return (
		<StaticPage
			title={staticPagesContent.disclaimer.title}
			content={staticPagesContent.disclaimer.content}
		/>
	)
}

export default Disclaimer
