import React from 'react'
import { staticPagesContent } from '../../../data'
import StaticPage from '../../../ui/StaticPage'

const CookiePolicy: React.FC = () => {
	return (
		<StaticPage
			title={staticPagesContent.cookiePolicy.title}
			content={staticPagesContent.cookiePolicy.content}
		/>
	)
}

export default CookiePolicy
