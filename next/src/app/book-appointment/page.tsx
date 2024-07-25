import Script from 'next/script'
import React from 'react'

export default function BookAppointment() {
	return (
		<>
			<div
				className="calendly-inline-widget"
				data-url="https://calendly.com/developer-thepixelketchup/30min?hide_event_type_details=1&hide_gdpr_banner=1"
				style={{ minWidth: '320px', height: '700px' }}
			></div>
			<Script
				type="text/javascript"
				src="https://assets.calendly.com/assets/external/widget.js"
				async
			/>
		</>
	)
}
