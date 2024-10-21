"use client"

import mortgageImage from '@/assets/blog_bottom_banner.png'
import Banner from '@/ui/Banner'
import BottomBanner from '@/ui/modules/blog/BottomBanner'
import FaqSection from '@/ui/tax-mortgage/FaqSection'
import Features from '@/ui/tax-mortgage/Features'
import MortgageProvidersSection from '@/ui/tax-mortgage/MortgageProvidersSection'
import Resources from '@/ui/tax-mortgage/Resources'
import Services from '@/ui/tax-mortgage/Services'
import Testimonials from '@/ui/tax-mortgage/Testimonials'
import {useLanguage} from "@/context/LanguageContext";

const page = () => {

	const {translations} = useLanguage()

	return (
		<>
			<Banner
				heading={translations.mortgage.banner.title}
				subheading={translations.mortgage.banner.description}
				imgUrl={mortgageImage}
				button
				buttonText={translations.mortgage.banner.cta}
				buttonLink="/book-appointment"
				className="min-h-[90vh]"
			/>
			<Features featuresData={translations.mortgage.features.featureCards} />
			<Services category="mortgage" title={translations.mortgage.services.title} description={translations.mortgage.services.description} buttons={translations.mortgage.services.buttons} cardData={translations.mortgage.services.cardData} />
			{/*<MortgageProvidersSection*/}
			{/*	title="Tailored Mortgage Solutions for Your Needs"*/}
			{/*	desc="We compare more than 40 banks, including your bank, and find the best deal for you. Now and in the future."*/}
			{/*	category="mortgage"*/}
			{/*/>*/}
			{/*<Testimonials category="mortgage" />*/}
			{/*<Resources category="mortgage" buttonURL="/knowledge-hub/mortgage" />*/}
			{/*<FaqSection category="mortgage" />*/}
			<BottomBanner />
		</>
	)
}

export default page
