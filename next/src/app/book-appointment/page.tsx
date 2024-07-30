import Script from 'next/script'
import React from 'react'

export default function BookAppointment() {
	return (
		<>
			<div
				className="calendly-inline-widget"
				data-url="https://calendly.com/developer-thepixelketchup/cash-vision"
				style={{
					minWidth: '320px',
					height: '800px',
				}}
			></div>
			<Script
				type="text/javascript"
				src="https://assets.calendly.com/assets/external/widget.js"
				async
			/>
		</>
	)
}
