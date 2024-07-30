import ContactForm from '@/ui/ContactForm'

export default function Page() {
	return (
		<>
			<div className="flex min-h-screen w-full flex-col items-center justify-around gap-8 bg-gradient-to-r from-blue-50 to-cyan-50 py-10 xl:flex-row">
				<ContactUsInfo />
				<ContactForm />
			</div>
			<div className="h-screen w-full">
				<Location />
			</div>
		</>
	)
}

function ContactUsInfo() {
	return (
		<div className="p-7 sm:p-4 md:p-0">
			<h1 className="pb-3 text-4xl font-medium lg:text-7xl">Contact Us</h1>
			<div className="flex flex-col gap-5 text-sm text-gray-700 md:text-base">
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
	return (
		<div className="flex h-full w-full flex-col-reverse items-center justify-center gap-14 px-5 py-10 sm:px-14 md:px-28 lg:flex-row lg:gap-20 xl:gap-28 xl:py-0">
			<iframe
				src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19515.35233245164!2d4.9104981335848175!3d52.30839825596878!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c60ba471eea09f%3A0xb55b5ed2f6f9497b!2sBurgemeester%20Stramanweg%20101%2C%201101%20AA%20Amsterdam%2C%20Netherlands!5e0!3m2!1sen!2sin!4v1722244974576!5m2!1sen!2sin"
				className="h-2/3 w-full rounded-xl lg:w-1/2"
				style={{ border: 0 }}
				loading="lazy"
			></iframe>
			<div className="flex w-full flex-col justify-center gap-2 md:gap-5 lg:w-[30vw]">
				<div className="flex flex-col">
					<h3 className="text-lg sm:text-2xl">Our Location</h3>
					<h1 className="text-2xl font-medium sm:text-3xl md:text-4xl">
						Connecting near and Far
					</h1>
				</div>
				<div className="flex flex-col gap-1">
					<h3 className="text-xl font-medium sm:text-2xl">Headquarters</h3>
					<p className="text-base font-light">
						Burgemeester Stramanweg 101,
						<br /> 2.0.7 1101 AA Amsterdam
					</p>
				</div>
				<div className="flex flex-col gap-1">
					<h3 className="text-xl font-medium sm:text-2xl">Opening Hours</h3>
					<div>
						<div className="flex items-center gap-10">
							<p>Mon - Fri</p>
							<p className="text-base font-light">9:00 am - 6:00 pm</p>
						</div>
						<div className="flex items-center gap-10">
							<p>Sat - Sun</p>
							<p className="text-base font-light">Closed</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
