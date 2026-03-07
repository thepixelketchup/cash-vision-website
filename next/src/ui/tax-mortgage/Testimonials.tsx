import { TestimonialSlider } from '../modules/Testimonials'
import testImage from '@/assets/testimonials.webp'
import { TestimonialsComponentType, TestimonialsDataType } from "@/types/CustomComponentTypes";
import { useEffect, useState } from "react";
import client from "@/lib/sanity/client";

const Testimonials = ({ category, title, description, testimonialData }: TestimonialsComponentType) => {

	const [reviews, setReviews] = useState<TestimonialsDataType[]>([])

	useEffect(() => {
		const fetchReviews = async () => {
			const fetchedReviews = await client.fetch<Sanity.Review[]>(
				`*[_type == "review"]`
			)
			if (fetchedReviews && fetchedReviews.length > 0) {
				let filteredReviews = fetchedReviews.filter(
					(review) => review.review_text && review.review_text.length >= 20
				)

				// Filter by category keyword if on tax or mortgage page
				if (category === "tax" || category === "mortgage") {
					const keyword = category.toLowerCase()
					const categoryMatches = filteredReviews.filter((review) =>
						review.review_text?.toLowerCase().includes(keyword)
					)
					// Fall back to all reviews if no keyword matches found
					if (categoryMatches.length > 0) {
						filteredReviews = categoryMatches
					}
				}

				// Fisher-Yates shuffle for random order on every reload
				for (let i = filteredReviews.length - 1; i > 0; i--) {
					const j = Math.floor(Math.random() * (i + 1));
					[filteredReviews[i], filteredReviews[j]] = [filteredReviews[j], filteredReviews[i]]
				}

				const mappedReviews = filteredReviews.slice(0, 10).map((review) => ({
					id: review._id,
					name: review.author_title || "Unknown",
					text: review.review_text || "",
					image: review.author_image,
					reviewNumber: review.reviews,
					reviewLink: review.review_link
				}))
				setReviews(mappedReviews)
			}
		}
		fetchReviews()
	}, [category])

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
