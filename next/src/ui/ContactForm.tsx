'use client'

import { FormEvent, useRef } from 'react'

const ContactForm = () => {
	const subRef = useRef<HTMLInputElement>(null)
	const emailRef = useRef<HTMLInputElement>(null)
	const messageRef = useRef<HTMLTextAreaElement>(null)

	async function handleSubmit(e: FormEvent) {
		e.preventDefault()
		if (emailRef.current && subRef.current && messageRef.current) {
			const email = emailRef.current.value
			const subject = subRef.current.value
			const message = messageRef.current.value

			try {
				const response = await fetch('/api/sendEmail', {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({ email, subject, message }),
				})
				const result = await response.json()
				if (result.success) {
					alert('Email sent and data stored successfully')
				} else {
					alert(`Error: ${result.message}`)
				}
			} catch (error) {
				console.error('Error sending email:', error)
				alert('An error occurred while sending the email.')
			}
		} else {
			alert('Please fill in all fields.')
		}
	}
	return (
		<div className="flex h-[700px] w-[500px] items-center justify-center">
			<form
				onSubmit={handleSubmit}
				className="flex h-full w-full flex-col items-center"
			>
				<input
					ref={subRef}
					type="text"
					name="subject"
					placeholder="Enquiry About What Topic"
					className="border border-gray-300"
				/>
				<input
					ref={emailRef}
					type="email"
					name="email"
					placeholder="Email"
					className="border border-gray-300"
				/>
				<textarea
					ref={messageRef}
					name="message"
					placeholder="Message"
					className="border border-gray-300"
				></textarea>
				<button type="submit" className="border border-gray-300">
					Submit Form
				</button>
			</form>
		</div>
	)
}

export default ContactForm
