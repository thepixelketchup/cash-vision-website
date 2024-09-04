import { TestimonialSlider } from '../modules/Testimonials'
import testImage from '@/assets/user2.png'

const Testimonials = () => {
	return (
		<div className="mb-20 mt-10 flex w-full items-center justify-center bg-beige200 px-mobileSides lg:px-sides">
			<div className="flex w-full justify-between py-28">
				<div className="flex h-1/2 w-1/3 flex-col justify-center text-darkBlue">
					<h1 className="text-[42px] font-bold">
						What our clients think of us
					</h1>
					<p className="text-xl font-medium">
						Buying a house involves a lot. Good and reliable mortgage advice is
						therefore important. These customers are happy to share their
						experience with Cash Vision
					</p>
				</div>
				<TestimonialSlider
					className="rounded-xl border-transparent bg-white"
					type="no-quote"
					testImage={testImage}
				/>
			</div>
		</div>
	)
}

export default Testimonials
