import React from 'react'
import { staticPagesContent } from '../../../data'
import StaticPage from '../../../ui/StaticPage'

const Copyright: React.FC = () => {
	return (
		<StaticPage
			title={staticPagesContent.copyright.title}
			content={staticPagesContent.copyright.content}
		/>
	)
}

export default Copyright
