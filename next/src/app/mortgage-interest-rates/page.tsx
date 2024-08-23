import Script from 'next/script'
import React from 'react'

const page = () => {
	return (
		<div className="min-h-screen">
			<iframe
				data-hypotheekbond-tool="renteoverzicht-all-iframe"
				data-auto-scrolling="enabled"
				src="https://a5775a10-338f-4daa-b5a7-9e69c5c13c15.tools.hypotheekbond.nl/renteoverzicht/all"
				style={{ width: '100%', height: '800px' }}
				frameBorder="0"
				scrolling="no"
				referrerPolicy="origin"
				allowTransparency={true}
			></iframe>
			<Script
				type="text/javascript"
				src="https://s.hstatic.nl/js/iframe/iframeResizer.min.js"
			></Script>
		</div>
	)
}

export default page
