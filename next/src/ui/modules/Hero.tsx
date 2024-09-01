import CustomButton from '../CustomButton'

const Hero = () => {
	return (
		<section className="flex min-h-screen w-full flex-col items-center justify-center">
			<div className="flex max-h-screen w-full justify-between">
				<div className="h-[90vh] w-2/5 bg-gray-300"></div>
				<div className="flex h-[90vh] w-1/2 flex-col justify-center gap-4 text-darkBlue">
					<h1 className="text-[42px] font-bold leading-[43px]">
						Navigating Dutch{' '}
						<span className="text-brown500">
							Taxes <br /> and Mortgages?
						</span>
					</h1>
					<h2 className="relative text-[42px] font-bold">
						"We're Your India Guide"
						<span className="bg-beige600 absolute bottom-2.5 left-[235px] -z-10 h-6 w-[250px] rounded-lg"></span>
					</h2>
					<p className="text-[20px] font-medium">
						Seamless Tax Filling and Mortgage Solutions <br />
						by Indian Experts
					</p>
					<CustomButton
						text="Get Started Now!"
						type="button"
						className="w-[250px]"
					/>
				</div>
			</div>
			<div className="bg-beige500 text-brown500 flex h-48 w-full flex-col items-center justify-center text-[36px]">
				<p>Reliable | Personal | Friendly</p>
				<p>Mortgage Related | Tax Related</p>
			</div>
		</section>
	)
}

export default Hero
