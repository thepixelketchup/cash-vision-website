import Banner from '@/ui/Banner'
import mortgageImage from '@/assets/blog_bottom_banner.png'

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
		</>
	)
}

export default page
