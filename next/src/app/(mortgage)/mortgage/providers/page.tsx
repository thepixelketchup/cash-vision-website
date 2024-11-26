'use client'

import staticBannerImg from '@/assets/blog_bottom_banner.png'
import { useLanguage } from '@/context/LanguageContext'
import { importAllImages } from '@/lib/utils'
import Banner from '@/ui/Banner'
import InterestProviderCard from '@/ui/InterestProviderCard'
import MortgageProvidersSection from '@/ui/tax-mortgage/MortgageProvidersSection'

const page = () => {
	const { translations } = useLanguage()

	const images = importAllImages(
		(require as any).context('@/assets/logos', false, /\.(png|jpe?g|svg)$/),
	)

	return (
		<div>
			<Banner
				imgUrl={staticBannerImg}
				heading={translations.mortgageInterestProviders.title}
				dutchHeading={translations.mortgageInterestProviders.title}
				subheading={translations.mortgageInterestProviders.subtitle}
				dutchSubHeading={translations.mortgageInterestProviders.subtitle}
			/>
			<div className="flex w-full items-center justify-center px-mobileSides py-10 xl:px-sides">
				<div className="flex w-full flex-wrap justify-center gap-5">
					{Object.keys(images).map((image, index) => (
						<InterestProviderCard
							key={index}
							image={images[image]}
							alt={image}
						/>
					))}
				</div>
			</div>
		</div>
	)
}

export default page
