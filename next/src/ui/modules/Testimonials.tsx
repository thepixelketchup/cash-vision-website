'use client'
import user from '@/assets/user.png'
import { cn } from '@/lib/utils'
import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { FaQuoteLeft, FaStar } from 'react-icons/fa6'
import { FiArrowLeftCircle, FiArrowRightCircle } from 'react-icons/fi'
import { TestimonialsDataType } from "@/types/CustomComponentTypes";
import Link from 'next/link'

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

export default Testimonials

function TestimonialCardContent({
	testimonial,
	type,
	testImage,
}: {
	testimonial: TestimonialsDataType
	type: "quote" | "no-quote"
	testImage?: string | StaticImport
}) {
	const [expanded, setExpanded] = useState(false)
	const [isClamped, setIsClamped] = useState(false)
	const textRef = useRef<HTMLParagraphElement>(null)

	useEffect(() => {
		const el = textRef.current
		if (el) {
			setIsClamped(el.scrollHeight > el.clientHeight)
		}
	}, [testimonial.text])

	const handleToggle = useCallback((e: React.MouseEvent) => {
		e.preventDefault()
		e.stopPropagation()
		setExpanded((prev) => !prev)
	}, [])

	return (
		<div className="flex flex-col justify-between bg-white rounded-2xl shadow-md p-6 w-full h-full min-h-[250px]">
			{type === "quote" && (
				<FaQuoteLeft className="text-darkBlue900 opacity-20 text-3xl" />
			)}

			<div>
				<p
					ref={textRef}
					className={cn("text-base", !expanded && "line-clamp-4")}
				>
					{testimonial.text}
				</p>
				{(isClamped || expanded) && (
					<button
						onClick={handleToggle}
						className="text-sm text-blue-600 hover:underline mt-1 font-medium"
					>
						{expanded ? "Show less" : "Read more"}
					</button>
				)}
			</div>

			<div className="flex items-center gap-3 mt-4">
				{(testImage || testimonial.image) && (
					<Image
						src={testImage ? testImage : testimonial.image!}
						alt="testimonial-image"
						width={50}
						height={50}
						className="rounded-full object-cover"
					/>
				)}

				<div>
					<h3 className="font-bold text-darkBlue900 uppercase text-sm">
						{testimonial.name}
					</h3>
					<div className="flex gap-1">
						{Array.from({
							length: testimonial.reviewNumber
								? Math.min(Math.max(testimonial.reviewNumber, 1), 5)
								: 5,
						}).map((_, i) => (
							<FaStar key={i} className="text-yellow-500 text-xs" />
						))}
					</div>
				</div>
			</div>
		</div>
	)
}

export function TestimonialSlider({
	className,
	type = "quote",
	testImage,
	category, // ✅ accepted but not used
	testimonialData = [],
}: {
	className?: string
	type?: "quote" | "no-quote"
	testImage?: string | StaticImport
	category?: "tax" | "about" | "mortgage"
	testimonialData?: TestimonialsDataType[]
}) {
	const [currentIndex, setCurrentIndex] = useState(0)
	const [visibleCount, setVisibleCount] = useState(4)

	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth < 640) setVisibleCount(1)
			else if (window.innerWidth < 1024) setVisibleCount(2)
			else setVisibleCount(4)
		}

		handleResize()
		window.addEventListener("resize", handleResize)
		return () => window.removeEventListener("resize", handleResize)
	}, [])

	const maxIndex = Math.max(testimonialData.length - visibleCount, 0)

	const nextSlide = () => {
		setCurrentIndex((prev) =>
			prev >= maxIndex ? 0 : prev + 1
		)
	}

	const prevSlide = () => {
		setCurrentIndex((prev) =>
			prev <= 0 ? maxIndex : prev - 1
		)
	}

	const cardWidthPercent = 100 / visibleCount

	if (!testimonialData.length) return null

	return (
		<div className={cn("w-full flex flex-col items-center gap-8", className)}>

			{/* Slider */}
			<div className="w-full overflow-hidden">
				<div
					className="flex transition-transform duration-500 ease-in-out"
					style={{
						transform: `translateX(-${currentIndex * cardWidthPercent}%)`,
					}}
				>
					{testimonialData.map((testimonial) =>
						testimonial.reviewLink ? (
							<Link
								target='_blank'
								href={testimonial.reviewLink}
								key={testimonial.id}
								style={{ flex: `0 0 ${cardWidthPercent}%` }}
								className="p-3 flex"
							>
								<TestimonialCardContent
									testimonial={testimonial}
									type={type}
									testImage={testImage}
								/>
							</Link>
						) : (
							<div
								key={testimonial.id}
								style={{ flex: `0 0 ${cardWidthPercent}%` }}
								className="p-3 flex"
							>
								<TestimonialCardContent
									testimonial={testimonial}
									type={type}
									testImage={testImage}
								/>
							</div>
						)
					)}
				</div>
			</div>

			{/* Arrows */}
			<div className="flex items-center gap-10 text-blue300">
				<FiArrowLeftCircle
					className="h-10 w-10 transition cursor-pointer hover:scale-110"
					onClick={prevSlide}
				/>
				<FiArrowRightCircle
					className="h-10 w-10 transition cursor-pointer hover:scale-110"
					onClick={nextSlide}
				/>
			</div>
		</div>
	)
}
