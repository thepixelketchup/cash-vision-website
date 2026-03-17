'use client'

import { TestimonialSlider } from '../modules/Testimonials'
import testImage from '@/assets/testimonials.webp'
import {
	TestimonialsComponentType,
	TestimonialsDataType,
} from '@/types/CustomComponentTypes'
import { useEffect, useState } from 'react'
import client from '@/lib/sanity/client'
import { useLanguage } from '@/context/LanguageContext'
import en from '@/locales/en'
import nl from '@/locales/nl'

const Testimonials = ({
	category,
	title,
	description,
	testimonialData,
}: TestimonialsComponentType) => {
	const [reviews, setReviews] = useState<TestimonialsDataType[]>([])
	const [ratingData, setRatingData] = useState<{
		average: number
		count: number
	} | null>(null)

	useEffect(() => {
		const fetchRating = async () => {
			const data = await client.fetch(`{
				"average": math::avg(*[_type == "review"].review_rating),
				"count": count(*[_type == "review"])
			}`)
			setRatingData(data)
		}
		fetchRating()
	}, [])

	useEffect(() => {
		const fetchReviews = async () => {
			const fetchedReviews =
				await client.fetch<Sanity.Review[]>(`*[_type == "review"]`)
			if (fetchedReviews && fetchedReviews.length > 0) {
				let filteredReviews = fetchedReviews.filter(
					(review) => review.review_text && review.review_text.length >= 20,
				)

				// Filter by category keyword if on tax or mortgage page
				if (category === 'tax' || category === 'mortgage') {
					const keyword = category.toLowerCase()
					const categoryMatches = filteredReviews.filter((review) =>
						review.review_text?.toLowerCase().includes(keyword),
					)
					// Fall back to all reviews if no keyword matches found
					if (categoryMatches.length > 0) {
						filteredReviews = categoryMatches
					}
				}

				// Fisher-Yates shuffle for random order on every reload
				for (let i = filteredReviews.length - 1; i > 0; i--) {
					const j = Math.floor(Math.random() * (i + 1))
					;[filteredReviews[i], filteredReviews[j]] = [
						filteredReviews[j],
						filteredReviews[i],
					]
				}

				const mappedReviews = filteredReviews.slice(0, 10).map((review) => ({
					id: review._id,
					name: review.author_title || 'Unknown',
					text: review.review_text || '',
					image: review.author_image,
					reviewNumber: review.reviews,
					reviewLink: review.review_link,
				}))
				setReviews(mappedReviews)
			}
		}
		fetchReviews()
	}, [category])

	const { language } = useLanguage()
	const t = language === 'en' ? en : nl
	let currentGoogleRating = t.home.testimonials.googleRating
	if (category === 'tax') currentGoogleRating = t.tax.testimonials.googleRating
	else if (category === 'mortgage')
		currentGoogleRating = t.mortgage.testimonials.googleRating
	else if (category === 'about')
		currentGoogleRating = t.aboutUs.testimonials.googleRating

	const ratingString = ratingData
		? ratingData.average.toFixed(1).replace('.', language === 'nl' ? ',' : '.')
		: language === 'nl'
			? '5,0'
			: '5.0'
	const countString = ratingData ? ratingData.count.toString() : '70'
	const finalGoogleRating = currentGoogleRating
		.replace('{{rating}}', ratingString)
		.replace('{{count}}', countString)

	return (
		<div className="mb-20 flex w-full items-center justify-center bg-beige200 px-mobileSides xl:px-sides">
			<div className="flex w-full flex-col items-center justify-between gap-5 py-28">
				<div className="flex h-1/2 w-full flex-col items-center justify-center text-darkBlue lg:w-1/2">
					<h1 className="text-[32px] font-bold lg:text-[36px] xl:text-[42px]">
						{title}
					</h1>
					<p className="text-center text-base font-medium md:text-lg lg:text-xl">
						{description}
					</p>
				</div>
				<div
					className="mt-2 text-center text-sm text-darkBlue md:text-base"
					dangerouslySetInnerHTML={{ __html: finalGoogleRating }}
				/>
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
