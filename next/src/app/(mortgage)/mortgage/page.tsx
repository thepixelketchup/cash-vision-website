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
				dutchHeading={translations.mortgage.banner.title}
				subheading={translations.mortgage.banner.description}
				dutchSubHeading={translations.mortgage.banner.description}
				imgUrl={mortgageImage}
				button
				buttonText={translations.mortgage.banner.cta}
				buttonLink="/mortgage/maximum-mortgage-calculator"
				className="min-h-[90vh]"
			/>
			<Features featuresData={translations.mortgage.features.featureCards} />
			<Services category="mortgage" title={translations.mortgage.services.title} description={translations.mortgage.services.description} buttons={translations.mortgage.services.buttons} cardData={translations.mortgage.services.cardData} />
			<MortgageProvidersSection
				title={translations.mortgage.mortgageProviders.title}
				desc={translations.mortgage.mortgageProviders.desc}
				category="mortgage"
			/>
			<Testimonials category="mortgage" title={translations.mortgage.testimonials.title} description={translations.mortgage.testimonials.description} testimonialData={translations.mortgage.testimonials.testimonialsData} />
			<Resources category="mortgage" buttonURL="/knowledge-hub/mortgage" title={translations.mortgage.resources.title} cta={translations.mortgage.resources.cta} blogs={translations.mortgage.resources.blogs} />
			<FaqSection category="mortgage" title={translations.mortgage.faq.title} faqData={translations.mortgage.faq.faqData} />
			<BottomBanner />
		</>
	)
}

export default page
