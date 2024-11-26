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
				dutchHeading={translations.tax.banner.title}
				subheading={translations.tax.banner.description}
				dutchSubHeading={translations.tax.banner.description}
				imgUrl={taxImage}
				button
				buttonText={translations.tax.banner.cta}
				buttonLink="/book-appointment"
				className="min-h-[90vh]"
			/>
			<Features title={translations.tax.features.title} featuresData={translations.tax.features.featureCards} />
			<Services category="tax" title={translations.tax.services.title} description={translations.tax.services.description} buttons={translations.tax.services.buttons} cardData={translations.tax.services.cardData} />
			<MortgageProvidersSection
				title={translations.tax.mortgageProviders.title}
				category="tax"
			/>
			<Testimonials category="tax" title={translations.tax.testimonials.title} description={translations.tax.testimonials.description} testimonialData={translations.tax.testimonials.testimonialsData} />
			<Resources category="tax" buttonURL="/knowledge-hub/tax" cta={translations.tax.resources.cta} title={translations.tax.resources.title} blogs={translations.tax.resources.blogs} />
			<FaqSection category="tax" title={translations.tax.faq.title} faqData={translations.tax.faq.faqData} />
			<BottomBanner />
		</>
	)
}

export default page
