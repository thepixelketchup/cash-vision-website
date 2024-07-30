'use client'

import Link from 'next/link'
import { FormEvent, useRef, forwardRef, useState } from 'react'
import ClipLoader from 'react-spinners/ClipLoader'

const ContactForm = () => {
	const emailRef = useRef<HTMLInputElement>(null)
	const messageRef = useRef<HTMLTextAreaElement>(null)
	const fNameRef = useRef<HTMLInputElement>(null)
	const lNameRef = useRef<HTMLInputElement>(null)
	const phoneRef = useRef<HTMLInputElement>(null)
	const [loading, setLoading] = useState<boolean>(false)

	const contactFormFields = [
		{ type: 'text', name: 'fName', placeholder: 'First Name', ref: fNameRef },
		{ type: 'text', name: 'lName', placeholder: 'Last Name', ref: lNameRef },
		{
			type: 'number',
			name: 'phone',
			placeholder: 'Phone Number',
			ref: phoneRef,
		},
		{ type: 'email', name: 'email', placeholder: 'Your email', ref: emailRef },
		{
			type: 'textarea',
			name: 'message',
			placeholder: 'How can we help?',
			ref: messageRef,
		},
	]

	async function handleSubmit(e: FormEvent) {
		e.preventDefault()
		if (
			emailRef.current &&
			messageRef.current &&
			fNameRef.current &&
			lNameRef.current &&
			phoneRef.current
		) {
			const email = emailRef.current.value
			const message = messageRef.current.value
			const fName = fNameRef.current.value
			const lName = lNameRef.current.value
			const phone = phoneRef.current.value

			try {
				setLoading(true)
				const response = await fetch('/api/sendEmail', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ email, message, fName, lName, phone }),
				})
				const result = await response.json()
				setLoading(false)

				if (result.success) {
					alert('Email sent and data stored successfully')
				} else {
					alert(`Error: ${result.message}`)
				}
			} catch (error) {
				setLoading(false)
				console.error('Error sending email:', error)
				alert('An error occurred while sending the email.')
			} finally {
				setLoading(false)
			}
		} else {
			alert('Please fill in all fields.')
		}
	}

	return (
		<div className="flex w-[80%] flex-col gap-8 rounded-3xl bg-white p-4 shadow-xl md:p-10 xl:w-2/5">
			<div>
				<h1 className="pb-2 text-3xl font-medium md:text-5xl">Get in Touch</h1>
				<p className="text-sm text-gray-500">You can reach us anytime</p>
			</div>
			<form
				onSubmit={handleSubmit}
				className="flex h-full w-full flex-col items-center gap-3"
			>
				<div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
					{contactFormFields.slice(0, 2).map((field, index) => (
						<CustomInput
							key={index}
							ref={field.ref}
							type={field.type}
							name={field.name}
							placeholder={field.placeholder}
						/>
					))}
				</div>
				{contactFormFields.slice(2).map((field, index) => (
					<CustomInput
						key={index}
						ref={field.ref}
						type={field.type}
						name={field.name}
						placeholder={field.placeholder}
					/>
				))}
				<button
					type="submit"
					className="flex w-full items-center justify-center gap-3 rounded-full bg-slate-800 py-3 text-xl text-white transition-all duration-200 ease-in-out hover:bg-opacity-90"
				>
					Submit{loading && `ting`}{' '}
					{loading && <ClipLoader size={20} color="#fff" />}
				</button>
				<p className="text-center text-sm text-gray-500 md:text-base">
					By contacting us, you agree to our{' '}
					<Link href="/terms-of-service" className="text-slate-800">
						Terms of service
					</Link>{' '}
					and{' '}
					<Link href="/privacy-policy" className="text-slate-800">
						Privacy Policy
					</Link>
				</p>
			</form>
		</div>
	)
}

export default ContactForm

type CustomInputType = {
	type: string
	name: string
	placeholder: string
}

const CustomInput = forwardRef<
	HTMLInputElement | HTMLTextAreaElement,
	CustomInputType
>(({ type, name, placeholder }, ref) => {
	return (
		<>
			{type === 'textarea' ? (
				<textarea
					ref={ref as React.Ref<HTMLTextAreaElement>}
					name={name}
					placeholder={placeholder}
					className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none md:text-lg"
					rows={8}
				></textarea>
			) : (
				<input
					ref={ref as React.Ref<HTMLInputElement>}
					type={type}
					name={name}
					placeholder={placeholder}
					className="w-full rounded-full border border-gray-200 px-4 py-3 text-sm outline-none md:text-lg"
				/>
			)}
		</>
	)
})
