'use client'
import { FiArrowRightCircle, FiArrowLeftCircle } from 'react-icons/fi'
import user from '@/assets/user.png'
import Image from 'next/image'
import { FaQuoteLeft } from 'react-icons/fa6'
import { useState } from 'react'

const Testimonials = () => {
	return (
		<div className="bg-beige200 mb-20 mt-10 flex w-full items-center justify-center px-mobileSides lg:px-sides">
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
				<TestimonialSlider />
			</div>
		</div>
	)
}

const testimonials = [
	{
		id: 1,
		text: 'The most important part of the Startup Framework is the samples. The samples form a set of 25 usable pages you can use as is or you can add new blocks from UI Kit.',
		name: 'Jessey Kirk, designmodo',
		image: user,
	},
	{
		id: 2,
		text: "Startup Framework is a great tool for creating websites. It's user-friendly and has a lot of design options.",
		name: 'John Doe, example.com',
		image: user,
	},
]

export default Testimonials

function TestimonialSlider() {
	const [currentIndex, setCurrentIndex] = useState(0)

	const nextSlide = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1,
		)
	}

	const prevSlide = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1,
		)
	}

	return (
		<div className="flex h-[60vh] w-1/2 flex-col items-center justify-center gap-5">
			<div className="border-beige700 relative h-full w-full overflow-hidden border border-x-0 border-y-2">
				<div
					className="flex h-full w-full transition-transform duration-500 ease-in-out"
					style={{ transform: `translateX(-${currentIndex * 100}%)` }}
				>
					{testimonials.map((testimonial, _) => (
						<div
							key={testimonial.id}
							className="flex w-full flex-shrink-0 items-center gap-10"
						>
							<FaQuoteLeft className="relative -top-28 h-28 w-28 text-darkBlue900 opacity-25" />
							<div className="flex min-h-[40vh] w-[55%] flex-col justify-center gap-8 py-14">
								<div className="relative flex w-full gap-2">
									<Image
										src={testimonial.image}
										alt="testimonial-image"
										className="h-20 w-20"
										width={80}
										height={80}
									/>
									<h2 className="absolute bottom-4 left-24 font-bold uppercase text-darkBlue900 opacity-25">
										{testimonial.name}
									</h2>
								</div>
								<p className="text-xl">{testimonial.text}</p>
							</div>
						</div>
					))}
				</div>
			</div>
			<div className="flex items-center justify-center gap-10 text-blue300">
				<FiArrowLeftCircle
					className="h-10 w-10 cursor-pointer"
					onClick={prevSlide}
				/>
				<FiArrowRightCircle
					className="h-10 w-10 cursor-pointer"
					onClick={nextSlide}
				/>
			</div>
		</div>
	)
}
