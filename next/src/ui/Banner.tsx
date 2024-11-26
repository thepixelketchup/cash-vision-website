"use client"

import { cn } from '@/lib/utils'
import { BannerProps } from '@/types/CustomComponentTypes'
import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Image from 'next/image'
import CustomButton from './CustomButton'
import {useLanguage} from "@/context/LanguageContext";

const Banner: React.FC<BannerProps> = ({
	heading,
	dutchHeading,
	subheading,
	dutchSubHeading,
	imgUrl,
	className,
	button,
	buttonText,
	buttonLink,
}) => {

	const {language} = useLanguage();

	return (
		<div
			className={cn(
				'flex min-h-[60vh] w-full items-center justify-center border border-gray-200 bg-banner-gradient px-mobileSides xl:px-sides',
				className,
			)}
		>
			<div className="container flex h-full flex-col-reverse items-center gap-8 px-0 py-8 md:flex-row md:justify-between md:py-0">
				<div className="flex h-full w-full flex-col justify-center gap-3 text-left text-[#1E0E62] md:w-1/2 lg:w-2/5">
					<h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
						{language==="nl"?dutchHeading:heading}
					</h1>
					<p className="text-sm font-medium md:text-lg">{language==="nl"?dutchSubHeading:subheading}</p>
					{button && (
						<CustomButton
							type="button"
							text={buttonText}
							href={buttonLink}
							className="rounded-lg sm:w-2/3 self-center md:self-start"
						/>
					)}
				</div>
				<Image
					src={imgUrl as StaticImport}
					alt="banner-img"
					className="mt-4 aspect-auto w-[70%] sm:mt-0 sm:w-[50%] md:w-[30%]"
				/>
			</div>
		</div>
	)
}

export default Banner
