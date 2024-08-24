import book_appointment from '@/assets/book_appointment.png'
import Image from 'next/image'
import Script from 'next/script'
import React from 'react'

export default function BookAppointment() {
	return (
		<div className="flex min-h-screen w-full items-center justify-center bg-beige-light pb-12 pt-16">
			<div className="flex h-full w-full flex-col items-center justify-between px-mobileSides lg:flex-row lg:items-start lg:px-sides">
				<div className="flex w-[380px] flex-col items-center justify-center text-center lg:items-start lg:text-left">
					<Image src={book_appointment} alt="Book Appointment" width={300} />
					<h1 className="pb-3 pt-3 text-3xl font-bold text-darkBlue lg:text-4xl">
						Schedule a call in just a few clicks!
					</h1>
				</div>
				<div className="my-10 w-full sm:w-4/5 sm:shadow-all lg:mx-10 lg:mt-0 lg:w-2/5 xl:w-[35%] 2xl:w-[30%]">
					<div
						className="calendly-inline-widget"
						data-url="https://calendly.com/developer-thepixelketchup/cash-vision?hide_event_type_details=1"
						style={{
							minWidth: '320px',
							height: '700px',
						}}
					></div>
					<Script
						type="text/javascript"
						src="https://assets.calendly.com/assets/external/widget.js"
						async
					></Script>
				</div>
			</div>
		</div>
	)
}
