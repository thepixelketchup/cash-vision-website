import ContactForm from '@/ui/ContactForm'

export default function Page() {
	return (
		<div className="flex h-screen w-full items-center justify-around bg-gradient-to-r from-blue-50 to-cyan-50">
			<ContactUsInfo />
			<ContactForm />
		</div>
	)
}

function ContactUsInfo() {
	return (
		<div>
			<h1 className="text-7xl font-medium">Contact Us</h1>
			<p>
				Email, call or complete the form to learn
				<br />
				Cash Vision can solve your mortgage related problems.
			</p>
			<p>Tax Advice{'\t'}info@cash-vision.nl</p>
			<p>
				Mortgage Advice{'\t'}
				mortgage@cash-vision.nl
			</p>
		</div>
	)
}
