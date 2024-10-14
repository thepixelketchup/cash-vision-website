"use client"

import Image from 'next/image'
import bottomBanner from '../../../assets/blog_bottom_banner.png'
import CustomButton from '@/ui/CustomButton'

const BottomBanner = () => {
	if (typeof window !== "undefined") {
		console.log(window.innerWidth);
	}
	return (
		<div className="mb-10 mt-10 flex h-auto w-full flex-col items-center justify-center px-mobileSides md:min-h-[30vh] xl:px-sides">
			<div className="relative flex h-full w-full flex-col items-center justify-around rounded-lg bg-opacity-70 bg-banner-gradient-reversed p-6 shadow-all md:flex-row md:py-10 lg:px-16">
				<div className="flex w-full flex-col items-center justify-center gap-5 text-center md:text-left lg:items-start">
					<h1 className="text-center text-2xl font-bold md:text-3xl lg:text-left">
						Want to get personal advice?
					</h1>
					<p className="w-full text-justify sm:text-center text-base md:text-lg lg:text-left xl:w-[30rem]">
						There are no charges applied to this call. Please <br className="hidden sm:block" />
						feel free to schedule it at your own convenience.
					</p>
					<CustomButton
						type="button"
						text={window.innerWidth>400?"Book an Appointment":"Book Appointment"}
						className="w-full text-sm sm:text-base sm:w-[300px] rounded-lg"
						href="/book-appointment"
					/>
				</div>
				<Image
					src={bottomBanner}
					alt="bottom-banner"
					className="absolute bottom-0 right-8 hidden aspect-auto w-[200px] md:bottom-8 lg:block lg:w-[320px]"
				/>
			</div>
		</div>
	)
}

export default BottomBanner
