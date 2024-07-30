import React from 'react'
import { staticpagesContent } from '../../data'
import StaticPage from '../../ui/StaticPage'

const Disclaimer: React.FC = () => {
	return (
		<StaticPage
			title={staticpagesContent.disclaimer.title}
			content={staticpagesContent.disclaimer.content}
		/>
	)
}

export default Disclaimer
