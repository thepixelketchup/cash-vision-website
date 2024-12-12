"use client"

import BottomBanner from './blog/BottomBanner'
import Features from './Features'
import Hero from './Hero'
import Services from './Services'
import Stats from './Stats'
import Testimonials from '@/ui/tax-mortgage/Testimonials'
import {useLanguage} from "@/context/LanguageContext";

export default function Home() {

	const {translations, language} = useLanguage()

	return (
		<>
			<Hero language={language} title={translations.home.hero.title} subtitle={translations.home.hero.subtitle} description={translations.home.hero.description} cta={translations.home.hero.cta} features={translations.home.hero.features} />
			<Stats stats={translations.home.stats.numbers} title={translations.home.stats.title} description={translations.home.stats.description} buttons={translations.home.stats.buttons} />
			<Services title={translations.home.services.title} cardData={translations.home.services.cardData} />
			<Features desc1={translations.home.features.desc1} desc2={translations.home.features.desc2} featureCards={translations.home.features.featureCards} cta={translations.home.features.cta} />
			<Testimonials category="about" title={translations.home.testimonials.title} description={translations.home.testimonials.description} testimonialData={translations.home.testimonials.testimonialsData} />
			<BottomBanner />
		</>
	)
}
