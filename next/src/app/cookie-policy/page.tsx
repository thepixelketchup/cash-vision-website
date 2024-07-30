import React from 'react'
import { staticpagesContent } from '../../data'
import StaticPage from '../../ui/StaticPage'

const CookiePolicy: React.FC = () => {
	return (
		<StaticPage
			title={staticpagesContent.cookiePolicy.title}
			content={staticpagesContent.cookiePolicy.content}
		/>
	)
}

export default CookiePolicy
