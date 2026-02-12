import { TestimonialSlider } from '../modules/Testimonials'
import testImage from '@/assets/testimonials.webp'
import { TestimonialsComponentType, TestimonialsDataType } from "@/types/CustomComponentTypes";
import { useEffect, useState } from "react";
import client from "@/lib/sanity/client";

const Testimonials = ({ category, title, description, testimonialData }: TestimonialsComponentType) => {

	const [reviews, setReviews] = useState<TestimonialsDataType[]>([])

	useEffect(() => {
		const fetchReviews = async () => {
			const fetchedReviews = await client.fetch<Sanity.Review[]>(`*[_type == "review"] | order(reviews desc)[0...15]`)
			if (fetchedReviews && fetchedReviews.length > 0) {
				const filteredReviews = fetchedReviews.filter((review) => review.review_text && review.review_text.length >= 20)
				const mappedReviews = filteredReviews.map((review) => ({
					id: review._id,
					name: review.author_title || "Unknown",
					text: review.review_text || "",
					image: review.author_image,
					reviewNumber: review.reviews,
					reviewLink: review.reviews_link
				}))
				setReviews(mappedReviews)
			}
		}
		fetchReviews()
	}, [])

	return (
		<div className="mb-20 flex w-full items-center justify-center bg-beige200 px-mobileSides xl:px-sides">
			<div className="flex flex-col items-center w-full justify-between gap-5 py-28">
				<div className="flex flex-col h-1/2 w-full lg:w-1/2 items-center justify-center text-darkBlue">
					<h1 className="text-[32px] lg:text-[36px] xl:text-[42px] font-bold">
						{title}
					</h1>
					<p className="text-base md:text-lg lg:text-xl font-medium">
						{description}
					</p>
				</div>
				<TestimonialSlider
					className="rounded-xl border-transparent"
					type="no-quote"
					testImage={reviews.length > 0 ? undefined : testImage}
					category={category}
					testimonialData={reviews.length > 0 ? reviews : testimonialData}
				/>
			</div>
		</div>
	)
}

export default Testimonials
