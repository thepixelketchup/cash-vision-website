import React from 'react'
import { staticpagesContent } from '../../data'
import StaticPage from '../../ui/StaticPage'

const Copyright: React.FC = () => {
	return (
		<StaticPage
			title={staticpagesContent.copyright.title}
			content={staticpagesContent.copyright.content}
		/>
	)
}

export default Copyright
