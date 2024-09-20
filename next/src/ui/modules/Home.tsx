import BottomBanner from './blog/BottomBanner'
import Features from './Features'
import Hero from './Hero'
import Services from './Services'
import Stats from './Stats'
import Testimonials from '@/ui/tax-mortgage/Testimonials'

export default function Home() {
	return (
		<>
			<Hero />
			<Stats />
			<Services />
			<Features />
			<Testimonials category="about" />
			<BottomBanner />
		</>
	)
}
