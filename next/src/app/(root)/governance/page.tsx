import React from 'react'
import { staticPagesContent } from '../../../data'
import StaticPage from '../../../ui/StaticPage'

const Governance: React.FC = () => {
	return (
		<StaticPage
			title={staticPagesContent.governance.title}
			content={staticPagesContent.governance.content}
		/>
	)
}

export default Governance
