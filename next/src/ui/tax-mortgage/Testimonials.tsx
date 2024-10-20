import { TestimonialSlider } from '../modules/Testimonials'
import testImage from '@/assets/testimonials.webp'
import {TestimonialsComponentType} from "@/types/CustomComponentTypes";

const desc = {
	tax:"At Cash Vision, we offer expert tax guidance, helping clients simplify complexities and optimize their financial outcomes. Rely on our experience to make your tax planning seamless and stress-free.",
	mortgage:"Cash Vision provides expert mortgage advice, helping clients find tailored solutions for their home financing needs. Trust our expertise to guide you through every step of the mortgage process with ease.",
	about:"Cash Vision delivers expert financial advice, offering personalized solutions to help clients achieve their goals. Trust their experience to guide you through every step of your financial journey."
}

const Testimonials = ({category, title, description, testimonialData}:TestimonialsComponentType) => {
	return (
		<div className="mb-20 flex w-full items-center justify-center bg-beige200 px-mobileSides xl:px-sides">
			<div className="flex flex-col items-center lg:items-start gap-8 lg:flex-row w-full justify-between py-28">
				<div className="flex flex-col h-1/2 w-full lg:w-1/3 items-center justify-center text-darkBlue">
					<h1 className="text-[32px] lg:text-[36px] xl:text-[42px] font-bold">
						{title}
					</h1>
					<p className="text-base md:text-lg lg:text-xl font-medium">
						{description}
					</p>
				</div>
				<TestimonialSlider
					className="rounded-xl border-transparent bg-white"
					type="no-quote"
					testImage={testImage}
					category={category}
					testimonialData={testimonialData}
				/>
			</div>
		</div>
	)
}

export default Testimonials
