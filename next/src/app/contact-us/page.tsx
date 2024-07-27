import ContactForm from '@/ui/ContactForm'

export default function Page() {
	return (
		<>
			<div className="flex h-screen w-full justify-around bg-gradient-to-r from-blue-50 to-cyan-50 pt-20">
				<ContactUsInfo />
				<ContactForm />
			</div>
			<div className="h-screen w-full"></div>
		</>
	)
}

function ContactUsInfo() {
	return (
		<div>
			<h1 className="pb-3 text-7xl font-medium">Contact Us</h1>
			<div className="flex flex-col gap-5 text-gray-700">
				<p>
					Email, call or complete the form to learn how
					<br />
					Cash Vision can solve your mortgage related problems.
				</p>
				<div>
					<h3>Email:</h3>
					<p>Tax Advice - info@cash-vision.nl</p>
					<p>Mortgage Advice - mortgage@cash-vision.nl</p>
				</div>
				<div>
					<h3>Phone Number</h3>
					<p>Tax Advice - 0639406777</p>
					<p>Mortgage Advice - 0681091600</p>
				</div>
			</div>
		</div>
	)
}

function Location() {
	return <>Location</>
}
