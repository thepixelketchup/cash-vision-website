import CustomButton from '../CustomButton'
import heroImg from "@/assets/couple.jpg";
import Image from "next/image";

const Hero = () => {
	return (
		<section className="flex min-h-screen w-full flex-col items-center justify-center">
			<div className="flex flex-col lg:flex-row w-full justify-center lg:gap-14 lg:justify-between">
				<Image src={heroImg} alt="hero image" className="h-[60vh] -z-10 object-cover sm:h-[50vh] md:h-[100vh] w-full lg:w-2/5"/>
				<div className="flex py-10 sm:py-20 xl:h-[100vh] w-full lg:w-1/2 flex-col justify-center gap-4 text-darkBlue px-mobileSides lg:px-0">
					<h1 className="text-[24px] xs:text-[28px] sm:text-[32px] xl:text-[42px] font-bold leading-[43px]">
						Navigating Dutch{' '}
						<span className="text-brown500">
							Taxes <br className="lg:block hidden" /> and Mortgages?
						</span>
					</h1>
					<h2 className="relative text-[20px] xs:text-[28px] sm:text-[32px] xl:text-[42px] font-bold">
						"We're Your Indian Advisors"
						<span className="absolute bottom-1.5 sm:bottom-2.5 left-[110px] sm:left-[178px] xl:left-[235px] -z-10 h-2 sm:h-3.5 xl:h-6 w-[160px] xs:w-[185px] sm:w-[250px] xl:w-[330px] rounded-md xl:rounded-lg bg-beige600"></span>
					</h2>
					<p className="text-[16px] sm:text-[18px] xl:text-[20px] font-medium">
						Seamless Tax Filling and Mortgage Solutions <br className="lg:block hidden" />
						by Indian Experts
					</p>
					<CustomButton
						text="Get Started Now!"
						type="button"
						className="self-center md:self-start w-[200px] sm:w-[250px] rounded-lg"
						href="/book-appointment"
					/>
				</div>
			</div>
			<p className="flex h-24 sm:h-40 w-full items-center justify-between sm:justify-around bg-beige500 text-xl xs:text-[24px] sm:text-[36px] text-brown500 px-mobileSides xl:px-sides">
				<span>Reliable</span> <span>|</span> <>Personal</> <span>|</span> <span>Friendly</span>
			</p>
		</section>
	)
}

export default Hero
