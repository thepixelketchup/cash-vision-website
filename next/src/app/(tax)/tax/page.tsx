import taxImage from '@/assets/taxImage.png'
import Banner from '@/ui/Banner'
import BottomBanner from '@/ui/modules/blog/BottomBanner'
import FaqSection from '@/ui/tax-mortgage/FaqSection'
import Features from '@/ui/tax-mortgage/Features'
import MortgageProvidersSection from '@/ui/tax-mortgage/MortgageProvidersSection'
import Resources from '@/ui/tax-mortgage/Resources'
import Services from '@/ui/tax-mortgage/Services'
import Testimonials from '@/ui/tax-mortgage/Testimonials'

const page = () => {
	return (
		<>
			<Banner
				heading="Maximize Your Tax Returns, Minimize Your Worries"
				subheading="Let your Indian Tax Advisors handle the complexities, while you focus on your life in Netherlands."
				imgUrl={taxImage}
				button
				buttonText="Get Started Now!"
				buttonLink="/book-appointment"
				className="min-h-[90vh]"
			/>
			<Features title="Navigating Dutch Taxes: A Complex Landscape" />
			<Services category="tax" />
			<MortgageProvidersSection
				title="Comprehensive Tax Solutions Tailored for You"
				desc="Tools and providers"
				category="tax"
			/>
			<Testimonials category="tax" />
			<Resources category="tax" buttonURL="/knowledge-hub/tax" />
			<FaqSection category="tax" />
			<BottomBanner />
		</>
	)
}

export default page
