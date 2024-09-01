import BottomBanner from './blog/BottomBanner'
import Hero from './Hero'
import Services from './Services'
import Stats from './Stats'

export default function Home() {
	return (
		<>
			<Hero />
			<Stats />
			<Services />
			<BottomBanner />
		</>
	)
}
