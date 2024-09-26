import { TestimonialSlider } from '../modules/Testimonials'
import testImage from '@/assets/testimonials.webp'

const Testimonials = ({category}:{category:"tax" | "mortgage" | "about"}) => {
	return (
		<div className="mb-20 flex w-full items-center justify-center bg-beige200 px-mobileSides xl:px-sides">
			<div className="flex flex-col items-center lg:items-start gap-8 lg:flex-row w-full justify-between py-28">
				<div className="flex flex-col h-1/2 w-full lg:w-1/3 items-center justify-center text-darkBlue">
					<h1 className="text-[32px] lg:text-[36px] xl:text-[42px] font-bold">
						What our clients think of us
					</h1>
					<p className="text-base md:text-lg lg:text-xl font-medium">
						Buying a house involves a lot. Good and reliable {category} advice is
						therefore important. These customers are happy to share their
						experience with Cash Vision
					</p>
				</div>
				<TestimonialSlider
					className="rounded-xl border-transparent bg-white"
					type="no-quote"
					testImage={testImage}
					category={category}
				/>
			</div>
		</div>
	)
}

export default Testimonials
