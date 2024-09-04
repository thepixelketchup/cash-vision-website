import Banner from '@/ui/Banner'
import mortgageImage from '@/assets/blog_bottom_banner.png'
import Features from '@/ui/tax-mortgage/Features'
import BottomBanner from '@/ui/modules/blog/BottomBanner'
import Testimonials from '@/ui/tax-mortgage/Testimonials'
import Resources from '@/ui/tax-mortgage/Resources'

const page = () => {
	return (
		<>
			<Banner
				heading="Navigating the Dutch Mortgage Market? We've Got You Covered"
				subheading="Let your Indian Expats handle the complexities, while you focus on your life in Netherlands."
				imgUrl={mortgageImage}
				button
				buttonText="Book an Appointment"
				buttonLink="#"
				className="min-h-[90vh]"
			/>
			<Features />
			<Testimonials />
			<Resources />
			<BottomBanner />
		</>
	)
}

export default page
