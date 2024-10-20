'use client'
import user from '@/assets/user.png'
import { cn } from '@/lib/utils'
import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Image from 'next/image'
import { useState } from 'react'
import { FaQuoteLeft } from 'react-icons/fa6'
import { FiArrowLeftCircle, FiArrowRightCircle } from 'react-icons/fi'
import {TestimonialsDataType} from "@/types/CustomComponentTypes";

const Testimonials = () => {
	return (
		<div className="mb-20 mt-10 flex w-full items-center justify-center bg-beige200 px-mobileSides xl:px-sides">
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
					testImage={user}
					category="about"
				/>
			</div>
		</div>
	)
}

const testimonials = {
	"tax": [
		{
			id: 1,
			text: 'Pankaj, Cash Vision is the best tax advisor you may ever come across in the Netherlands. He is extremely knowledgeable and provides deep insights on how to handle complex matters. Very calm and will patiently listen and solve your queries. Strongly recommended. Loved working with him for filing my one-man company annual return.',
			name: 'Rahul Kandoi',
			image: user,
		},
		{
			id: 2,
			text: 'It was a very good experience to connect with Cash Vision employees to file tax returns for myself and my partner. They explained in detail all the required information and answered all questions and doubts. Thanks, Cash Vision.',
			name: 'Praveen gk',
			image: user,
		},
		{
			id: 3,
			text: 'I am grateful to the Cash Vision team for their advice that has helped me get the most out of my tax return. I\'ve filed my taxes with them for the last 3 years. This is a different business compared to your average Dutch tax advisors. They go above and beyond with their personalised service to get you the best returns possible. In one case, they even helped me out on a Sunday when I needed some urgent advice and was late in filing my return. This is a family business and they also offer Financial advice for home loans and businesses. I\'d recommend this to anyone that is looking for good and reliable service that keeps your best interest at heart with everything they do, which is rare to find in Amsterdam.',
			name: 'Swati Bahuguna',
			image: user,
		},
		{
			id: 4,
			text: 'Cash Vision helped me in filing my Income tax return. They are very knowledgeable on the Dutch taxation system and their service was quick and efficient. Overall my experience with Cash Vision is good.',
			name: 'Sujeev Kumar',
			image: user,
		},
		{
			id: 5,
			text: 'I have filed my income tax return with the help of Cash Vision and I will definitely recommend their service. They were patient enough to answer all my questions and also provided suggestions to help me save tax.',
			name: 'Laxmikanth',
			image: user,
		}
	],

	"mortgage": [
		{
			id: 1,
			text: 'We had a great experience working with Cash Vision. They were professional and supportive from the very beginning. They guided us through every step of the mortgage process with clear explanations and prompt responses to our queries. Their expert advice and dedication made the process really stress-free. We highly recommend Cash Vision to anyone in need of mortgage services.',
			name: 'Sarbani Burman',
			image: user,
		},
		{
			id: 2,
			text: "Smooth and professional. Everything was made clear from the first phone call. I didn't have to worry about anything and I got the best rate available in the market. I would definitely recommend Cash Vision to anyone who is looking out for a mortgage advisor.",
			name: 'Rahul Bhardwaj',
			image: user,
		},
		{
			id: 3,
			text: 'I had the best experience with Cash Vision for mortgage advice. Cash Vision was a great help with answering all the silliest questions and was reachable anytime. My loan process was very smooth because of Cash Vision. I would definitely recommend Cash Vision for mortgage services.',
			name: 'Narayan Reddy',
			image: user,
		},
		{
			id: 4,
			text: 'Radhika and the Cash Vision team were super helpful with our house buying efforts and provided excellent and timely mortgage advice. I would recommend them if you\'re looking to get your own place. Right from interest rates to smooth banking and notary communication, you can count on them.',
			name: 'Proma Nautiyal',
			image: user,
		},
		{
			id: 5,
			text: 'I would like to share my experience with Cash Vision, a firm that provided me with mortgage advice. Radhika, who assisted me throughout the process, offered a personalised service with great attention to detail. She patiently explained every step of the process and kindly answered all of my questions. I felt comfortable discussing all my queries with her and seeking guidance on what best suited my financial condition. I strongly recommend Cash Vision for mortgage advice.',
			name: 'Sudheer Yalla',
			image: user,
		}
	],

	"about":[
		{
			id: 1,
			text: 'Radhika and the Cash Vision team were super helpful with our house buying efforts and provided excellent and timely mortgage advice. I would recommend them if you\'re looking to get your own place. Right from interest rates to smooth banking and notary communication, you can count on them.',
			name: 'Proma Nautiyal',
			image: user,
		},
		{
			id: 2,
			text: 'I have filed my income tax return with the help of Cash Vision and I will definitely recommend their service. They were patient enough to answer all my questions and also provided suggestions to help me save tax.',
			name: 'Laxmikanth',
			image: user,
		},
		{
			id: 3,
			text: 'I had the best experience with Cash Vision for mortgage advice. Cash Vision was a great help with answering all the silliest questions and was reachable anytime. My loan process was very smooth because of Cash Vision. I would definitely recommend Cash Vision for mortgage services.',
			name: 'Narayan Reddy',
			image: user,
		},
		{
			id: 4,
			text: 'Pankaj, Cash Vision is the best tax advisor you may ever come across in the Netherlands. He is extremely knowledgeable and provides deep insights on how to handle complex matters. Very calm and will patiently listen and solve your queries. Strongly recommended. Loved working with him for filing my one-man company annual return.',
			name: 'Rahul Kandoi',
			image: user,
		},
		{
			id: 5,
			text: 'It was a very good experience to connect with Cash Vision employees to file tax returns for myself and my partner. They explained in detail all the required information and answered all questions and doubts. Thanks, Cash Vision.',
			name: 'Praveen gk',
			image: user,
		},
	]
}

export default Testimonials

export function TestimonialSlider({
	className,
	type = 'quote',
	testImage,
	category,
	testimonialData
}: {
	className?: string
	type?: 'quote' | 'no-quote'
	testImage?: string | StaticImport
	category?:'tax' | 'about' | 'mortgage'
	testimonialData?:TestimonialsDataType[]
}) {
	const [currentIndex, setCurrentIndex] = useState(0)

	const nextSlide = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === testimonialData!.length - 1 ? 0 : prevIndex + 1,
		)
	}

	const prevSlide = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === 0 ? testimonialData!.length - 1 : prevIndex - 1,
		)
	}

	return (
		<div
			className={cn(
				'flex min-h-[60vh] w-full flex-col items-center justify-center gap-5 lg:w-1/2',
			)}
		>
			<div
				className={cn(
					'relative h-full w-full overflow-hidden border border-x-0 border-y-2 border-beige700',
					className,
				)}
			>
				<div
					className="flex h-full w-full transition-transform duration-500 ease-in-out"
					style={{ transform: `translateX(-${currentIndex * 100}%)` }}
				>
					{testimonialData!.map((testimonial, _) => (
						<div
							key={testimonial.id}
							className="flex w-full flex-shrink-0 items-center justify-center gap-10"
						>
							{type === 'quote' && (
								<FaQuoteLeft className="relative -top-28 h-28 w-28 text-darkBlue900 opacity-25" />
							)}
							<div className="flex min-h-[40vh] min-w-[55%] flex-col justify-center gap-8 px-10 py-5">
								<div className="flex w-full flex-col items-center gap-2">
									<Image
										src={testImage ? testImage : testimonial.image}
										alt="testimonial-image"
										className={cn(
											'h-20 w-20',
											type === 'no-quote' && 'h-28 w-28 rounded-xl',
										)}
										width={80}
										height={80}
									/>
									<h2
										className={cn(
											'text-center font-bold uppercase text-darkBlue900',
										)}
									>
										{testimonial.name}
									</h2>
								</div>
								<p className="text-lg">{testimonial.text}</p>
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
