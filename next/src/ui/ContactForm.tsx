'use client'

import React, { FormEvent, forwardRef, useRef, useState } from 'react'
import { Turnstile } from '@marsidev/react-turnstile'
import ClipLoader from 'react-spinners/ClipLoader'
import CustomButton from './CustomButton'
import { ContactFormField, ContactFormType } from '@/types/CustomComponentTypes'

const ContactForm = ({ title, fields, cta }: ContactFormType) => {
	const emailRef = useRef<HTMLInputElement>(null)
	const messageRef = useRef<HTMLTextAreaElement>(null)
	const fNameRef = useRef<HTMLInputElement>(null)
	const lNameRef = useRef<HTMLInputElement>(null)
	const phoneRef = useRef<HTMLInputElement>(null)

	const [captchaToken, setCaptchaToken] = useState<string | null>(null)
	const [loading, setLoading] = useState<0 | 1 | 2>(0)

	function merge(fields: ContactFormField[], refs: React.RefObject<any>[]) {
		fields.forEach((field, i) => {
			field['ref'] = refs[i]
		})
		return fields
	}

	const refs = [fNameRef, lNameRef, phoneRef, emailRef, messageRef]
	const contactFormFields = merge(fields, refs)

	async function handleSubmit(e: FormEvent) {
		e.preventDefault()

		if (!captchaToken) {
			alert('Please complete captcha verification')
			return
		}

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
					body: JSON.stringify({
						email,
						message,
						fName,
						lName,
						phone,
						token: captchaToken,
					}),
				})

				if (!response.ok) {
					throw new Error('Captcha or email failed')
				}

				setLoading(2)

				emailRef.current.value = ''
				messageRef.current.value = ''
				fNameRef.current.value = ''
				lNameRef.current.value = ''
				phoneRef.current.value = ''

				setCaptchaToken(null)

				setTimeout(() => {
					setLoading(0)
				}, 1500)
			} catch (error) {
				setLoading(0)
				console.error('Error sending email:', error)
				alert('An error occurred while sending the email.')
			}
		}
	}

	return (
		<div className="flex flex-col gap-8">
			<div>
				<h1 className="pb-2 text-3xl font-medium text-darkBlue md:text-5xl">
					{title}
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

				{/* Cloudflare Turnstile CAPTCHA */}
				<div className="mt-4">
					<Turnstile
						siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
						onSuccess={(token) => setCaptchaToken(token)}
						onExpire={() => setCaptchaToken(null)}
					/>
				</div>

				<CustomButton
					variants="primary"
					type="submit"
					text={
						loading === 0
							? cta.initial
							: loading === 1
								? cta.loading
								: cta.final
					}
					className={`w-1/2 ${loading === 2 && 'bg-green-600'}`}
					disabled={!captchaToken || loading === 1}
				/>

				{loading === 1 && (
					<div className="mt-2">
						<ClipLoader size={20} />
					</div>
				)}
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
						required
					/>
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
						required
					/>
				</div>
			)}
		</>
	)
})
