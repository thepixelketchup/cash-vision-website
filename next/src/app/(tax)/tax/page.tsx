"use client"

import taxImage from '@/assets/taxImage.png'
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
				heading={translations.tax.banner.title}
				subheading={translations.tax.banner.description}
				imgUrl={taxImage}
				button
				buttonText={translations.tax.banner.cta}
				buttonLink="/book-appointment"
				className="min-h-[90vh]"
			/>
			<Features title={translations.tax.features.title} featuresData={translations.tax.features.featureCards} />
			<Services category="tax" />
			<MortgageProvidersSection
				title="Comprehensive Tax Solutions Tailored for You"
				desc="Tools and providers"
				category="tax"
			/>
			{/*<Testimonials category="tax" />*/}
			<Resources category="tax" buttonURL="/knowledge-hub/tax" />
			<FaqSection category="tax" />
			<BottomBanner />
		</>
	)
}

export default page
