'use client'

import { FormEvent, forwardRef, useRef, useState } from 'react'
import ClipLoader from 'react-spinners/ClipLoader'
import CustomButton from './CustomButton'

const ContactForm = () => {
	const emailRef = useRef<HTMLInputElement>(null)
	const messageRef = useRef<HTMLTextAreaElement>(null)
	const fNameRef = useRef<HTMLInputElement>(null)
	const lNameRef = useRef<HTMLInputElement>(null)
	const phoneRef = useRef<HTMLInputElement>(null)
	const [loading, setLoading] = useState<0|1|2>(0)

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
				setLoading(1)
				const response = await fetch('/api/sendEmail', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ email, message, fName, lName, phone }),
				})
				setLoading(2)
				emailRef.current.value=""
				messageRef.current.value=""
				fNameRef.current.value=""
				lNameRef.current.value=""
				phoneRef.current.value=""
				setTimeout(() => {
					setLoading(0);
				}, 1500);
			} catch (error) {
				setLoading(0)
				console.error('Error sending email:', error)
				alert('An error occurred while sending the email.')
			}
		} else {
			alert('Please fill in all fields.')
		}
	}

	return (
		<div className="flex flex-col gap-8">
			<div>
				<h1 className="pb-2 text-3xl font-medium text-darkBlue md:text-5xl">
					Do you have any question or comments?
				</h1>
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
				<CustomButton
					variants="primary"
					type="submit"
					text={
						loading === 0 ? "Send" :
							loading === 1 ? "Sending" :
								"Sent"
					}
					className={`w-1/2 ${loading===2 && 'bg-green-600'}`}
				/>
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
				<div className="flex w-full flex-col gap-2">
					<label className="font-bold text-darkBlue">
						{name[0].toUpperCase() + name.slice(1)}
					</label>
					<textarea
						ref={ref as React.Ref<HTMLTextAreaElement>}
						name={name}
						placeholder={placeholder}
						className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none md:text-lg"
						rows={8}
					></textarea>
				</div>
			) : (
				<div className="flex w-full flex-col gap-2">
					<label className="font-bold text-darkBlue">{placeholder}</label>
					<input
						ref={ref as React.Ref<HTMLInputElement>}
						type={type}
						name={name}
						placeholder={placeholder}
						className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none md:text-lg"
					/>
				</div>
			)}
		</>
	)
})
