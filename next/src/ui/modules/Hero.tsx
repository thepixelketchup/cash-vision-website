import heroImg from '@/assets/couple.jpg'
import { HeroPropTypes } from '@/types/CustomComponentTypes'
import Image from 'next/image'
import CustomButton from '../CustomButton'
import { Fragment } from 'react'

const Hero = ({
	title,
	subtitle,
	description,
	cta,
	features,
	language
}: HeroPropTypes) => {
	return (
		<section className="flex min-h-screen w-full flex-col items-center justify-center">
			<div className="flex w-full flex-col justify-center lg:flex-row lg:justify-between lg:gap-14">
				<Image
					src={heroImg}
					loading="eager"
					alt="hero image"
					className="-z-10 h-[60vh] w-full object-cover sm:h-[70vh] md:h-[100vh] lg:w-2/5"
				/>
				<div className="flex w-full flex-col justify-center gap-4 px-mobileSides py-10 text-darkBlue sm:py-14 lg:w-1/2 lg:px-0 xl:h-[100vh]">
					<h1
						className="xs:text-[28px] text-[24px] font-bold leading-[43px] sm:text-[32px] xl:text-[42px]"
						dangerouslySetInnerHTML={{ __html: title }}
					/>
					<h2 className="xs:text-[28px] relative text-[20px] font-bold sm:text-[32px] xl:text-[42px]">
						{language === "en" ? subtitle.split(' ').slice(0, -2).join(' ') : subtitle.split(' ').slice(0, -1).join(' ')}{' '}
						<span className="relative">
							{language === "en" ? subtitle.split(' ').slice(-2).join(' ') : subtitle.split(' ').slice(-1).join(' ')}
							<span className="absolute bottom-0 left-0 -z-10 h-[40%] w-full rounded-md bg-beige600 xl:rounded-lg"></span>
						</span>
					</h2>

					<p
						className="text-[16px] font-medium sm:text-[18px] xl:text-[20px]"
						dangerouslySetInnerHTML={{ __html: description }}
					/>
					<CustomButton
						text={cta}
						type="button"
						className="w-[200px] rounded-lg sm:w-[250px]"
						href="/book-appointment"
					/>
				</div>
			</div>
			<p className="flex h-24 w-full items-center justify-between bg-beige500 px-mobileSides text-[16px] text-brown500 sm:h-40 sm:justify-around sm:text-[28px] xl:px-sides">
				{features.map((feature, index) => (
					<Fragment key={index}>
						<span>{feature}</span>
						{index !== features.length - 1 && <span>|</span>}
					</Fragment>
				))}
			</p>
		</section>
	)
}

export default Hero
